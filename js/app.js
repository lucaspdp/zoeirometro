(function () {
  'use strict';

  const Z = window.Zoeirometro;
  const W = window.ZoeiraWidgets;
  const esc = W.esc;
  const $ = (id) => document.getElementById(id);

  const API = 'https://api.github.com';
  const CACHE_MIN = 15;
  const CONTADOR = 'https://abacus.jasoncameron.dev';
  const MAX_PAGINAS = 5;
  const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const form = $('guiche'), campo = $('usuario'), botao = $('emitir'), aviso = $('aviso');
  const resultado = $('resultado'), laudoEl = $('laudo'), grade = $('widgets-grade'), firma = $('firma');
  const seletor = $('idiomas'), contador = $('contador');

  const L = Z.idiomas[document.documentElement.lang.slice(0, 2)];
  const local = location.protocol === 'file:';
  let ultimo = null;

  function avisar(texto, erro) {
    aviso.textContent = texto;
    aviso.classList.toggle('erro', !!erro);
  }

  // os links de idioma levam junto o ?u= e guardam a escolha pra próxima visita
  seletor.addEventListener('click', (ev) => {
    const a = ev.target.closest('a');
    if (!a) return;
    ev.preventDefault();
    try { localStorage.setItem('zr:lang', a.lang.slice(0, 2)); } catch (e) {}
    location.href = a.getAttribute('href') + (local ? 'index.html' : '') + location.search;
  });

  function desenharFirma(semente) {
    firma.innerHTML = W.partesRosacea(semente, 400, 400, 390, { camadas: 12, pontos: 360, espessura: 0.7 })
      .map((g) => `<svg viewBox="0 0 800 800">${g}</svg>`)
      .join('');
  }
  function trocarFirma(semente) {
    if (semMovimento) return desenharFirma(semente);
    firma.classList.add('trocando');
    setTimeout(() => {
      desenharFirma(semente);
      firma.classList.remove('trocando');
    }, 600);
  }

  // 'get' só lê; 'hit' soma um. Se o serviço cair, o contador some e o resto segue igual.
  async function contar(acao) {
    try {
      const r = await fetch(`${CONTADOR}/${acao}/zoeirometro/laudos`);
      if (!r.ok) return;
      const { value } = await r.json();
      if (typeof value !== 'number') return;
      contador.textContent = L.ui.contador(value);
      contador.hidden = false;
    } catch (e) {}
  }

  class Falha extends Error {
    constructor(texto) {
      super('falha');
      this.texto = texto;
    }
  }

  async function pedir(url) {
    let r;
    try {
      r = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
    } catch (e) {
      throw new Falha(L.ui.erroRede);
    }
    if (r.status === 404) throw new Falha(L.ui.erroNaoExiste);
    if (r.status === 403 || r.status === 429) {
      const volta = Number(r.headers.get('x-ratelimit-reset')) * 1000;
      throw new Falha(L.ui.erroCota(
        volta ? new Date(volta).toLocaleTimeString(L.html, { hour: '2-digit', minute: '2-digit' }) : null
      ));
    }
    if (!r.ok) throw new Falha(L.ui.erroHttp(r.status));
    return r.json();
  }

  async function buscarPerfil(login) {
    const chave = 'zr:' + login.toLowerCase();
    try {
      const salvo = JSON.parse(sessionStorage.getItem(chave));
      if (salvo && Date.now() - salvo.t < CACHE_MIN * 6e4) return salvo;
    } catch (e) {}

    const user = await pedir(`${API}/users/${encodeURIComponent(login)}`);
    const repos = [];
    for (let p = 1; p <= MAX_PAGINAS; p++) {
      const lote = await pedir(`${API}/users/${encodeURIComponent(login)}/repos?type=owner&sort=full_name&per_page=100&page=${p}`);
      repos.push(...lote);
      if (lote.length < 100) break;
    }
    // só os campos usados, senão estoura o sessionStorage em perfil grande
    const enxuto = repos.map((r) => ({
      name: r.name, fork: r.fork, archived: r.archived, description: r.description,
      license: r.license ? 1 : null, topics: r.topics, homepage: r.homepage, has_pages: r.has_pages,
      language: r.language, stargazers_count: r.stargazers_count, forks_count: r.forks_count,
      pushed_at: r.pushed_at, created_at: r.created_at,
    }));
    const dados = { t: Date.now(), user, repos: enxuto };
    try { sessionStorage.setItem(chave, JSON.stringify(dados)); } catch (e) {}
    return Object.assign({ novo: true }, dados);
  }

  async function avatarEmbutido(url) {
    try {
      const r = await fetch(url + (url.includes('?') ? '&' : '?') + 's=160');
      const blob = await r.blob();
      return await new Promise((ok, erro) => {
        const leitor = new FileReader();
        leitor.onload = () => ok(leitor.result);
        leitor.onerror = erro;
        leitor.readAsDataURL(blob);
      });
    } catch (e) {
      return null;
    }
  }

  const decimal = (n) => n.toFixed(1).replace('.', L.decimal);

  function htmlLaudo(l, user, agora) {
    const ui = L.ui;
    const f = l.fatos;
    const hoje = new Date(agora);
    const emissao = L.data(hoje.getUTCDate(), hoje.getUTCMonth() + 1, hoje.getUTCFullYear());
    const quem = l.tipo === 'Organization' ? ui.org : ui.desde(f.anosDeConta);

    const exames = l.metricas.map((m, i) => {
      const classe = m.valor < 34 ? 'baixa' : m.valor < 67 ? 'media' : 'alta';
      return `<li class="exame ${classe}" style="--v:${m.valor};--i:${i}">
        <h4 class="exame-nome">${esc(m.nome)}<small>${esc(ui.peso(m.peso))}</small></h4>
        <div class="barra" role="img" aria-label="${m.valor} ${esc(ui.de100)}"><i></i></div>
        <span class="exame-valor" aria-hidden="true">${m.valor}</span>
        <div class="exame-texto">
          <p class="exame-mede">${esc(m.mede)}</p>
          <p class="exame-fato">${esc(m.fato)}.</p>
          <p class="mao">${esc(m.zoeira)}</p>
        </div>
      </li>`;
    }).join('');

    const recs = l.recs.map((r) => `<li class="rec">
        <div class="rec-ganho ${r.ganho === null ? 'sem' : ''}">${
          r.ganho === null ? `<b>${esc(ui.semAtalho)}</b>` : `<b>+${decimal(r.ganho)}</b><span>${esc(ui.pontos(r.ganho))}</span>`
        }</div>
        <div>
          <h4>${esc(r.titulo)}</h4>
          <p>${esc(r.detalhe)}</p>
          <p class="rec-metrica">${esc(ui.melhora(r.metrica))}</p>
        </div>
      </li>`).join('');

    const resumoRecs = l.projetada > l.nota ? ui.recsResumo(l.nota, l.projetada) : ui.recsSemGanho;
    const soma = l.metricas.reduce((s, m) => s + (m.valor * m.peso) / 100, 0);
    const linhas = l.metricas.map((m) => `<tr>
        <td>${esc(m.nome)}<small>${esc(m.formula)}</small></td>
        <td class="n">${m.valor}</td><td class="n">${m.peso}%</td><td class="n">${decimal((m.valor * m.peso) / 100)}</td>
      </tr>`).join('');
    const limite = f.totalDeclarado > f.total ? ui.limite(f.totalDeclarado, f.total) : '';

    return `
      <header class="laudo-topo">
        <img src="${esc(user.avatar_url)}" alt="" width="88" height="88">
        <div>
          <p class="laudo-tipo">${esc(ui.tipo)}</p>
          <h2>${esc(l.nome)}</h2>
          <p class="laudo-quem"><a href="https://github.com/${esc(l.login)}" rel="noopener">@${esc(l.login)}</a>. ${esc(quem)}</p>
        </div>
        <dl class="laudo-registro">
          <div><dt>${esc(ui.protocolo)}</dt><dd>${esc(l.protocolo)}</dd></div>
          <div><dt>${esc(ui.emitidoEm)}</dt><dd>${esc(emissao)}</dd></div>
        </dl>
      </header>

      <section class="veredito" aria-label="${esc(ui.veredito)}">
        <div class="selo-nota">
          <svg viewBox="0 0 240 240" aria-hidden="true">${W.rosacea(l.semente, 120, 120, 118, { camadas: 9, pontos: 280, cor: '#12302e', espessura: 0.55, miolo: false })}</svg>
          <div><span class="nota" id="nota" aria-label="${esc(ui.notaAria(l.nota))}">${l.nota}</span><span class="nota-de">${esc(ui.de100)}</span></div>
        </div>
        <div>
          <h3 class="titulo">${esc(l.titulo)}</h3>
          <p class="mao">${esc(l.veredito)}</p>
          <span class="carimbo" id="carimbo">${esc(l.carimbo)}</span>
          ${l.autor ? `<span class="carimbo carimbo-autor">${esc(l.autor.selo)}</span>
          <p class="mao nota-autor">${esc(l.autor.nota)}</p>` : ''}
        </div>
      </section>

      <section class="secao">
        <h3>${esc(ui.exames)}</h3>
        <p>${esc(ui.examesIntro)}</p>
        <ul class="exames">${exames}</ul>
      </section>

      <section class="secao">
        <h3>${esc(ui.recs)}</h3>
        ${l.recs.length
          ? `<p>${esc(resumoRecs)}</p><ul class="recs">${recs}</ul>`
          : `<p class="sem-recs">${esc(ui.semRecs)}</p>`}
      </section>

      <details class="conta">
        <summary>${esc(ui.conta)}</summary>
        <div class="conta-rolagem">
          <table>
            <thead><tr><th>${esc(ui.colExame)}</th><th class="n">${esc(ui.colValor)}</th><th class="n">${esc(ui.colPeso)}</th><th class="n">${esc(ui.colEntra)}</th></tr></thead>
            <tbody>${linhas}</tbody>
            <tfoot><tr><td>${esc(ui.soma(l.nota))}</td><td></td><td class="n">100%</td><td class="n">${decimal(soma)}</td></tr></tfoot>
          </table>
        </div>
        <p class="conta-nota">${esc(ui.contaNota + limite)}</p>
      </details>`;
  }

  function contarAte(el, alvo) {
    const inicio = performance.now(), dur = 1100;
    (function passo(t) {
      const p = Math.min(1, (t - inicio) / dur);
      el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(passo);
    })(inicio);
  }

  function animarChegada(l) {
    laudoEl.classList.remove('chegou', 'batido');
    void laudoEl.offsetWidth; // força reflow pra animação rodar de novo
    laudoEl.classList.add('chegou');
    if (!semMovimento) contarAte($('nota'), l.nota);
    $('carimbo').addEventListener('animationend', () => laudoEl.classList.add('batido'), { once: true });

    const olho = new IntersectionObserver((itens) => {
      itens.forEach((it) => {
        if (it.isIntersecting) {
          it.target.classList.add('visivel');
          olho.unobserve(it.target);
        }
      });
    }, { threshold: 0.4 });
    laudoEl.querySelectorAll('.exame').forEach((e) => olho.observe(e));
  }

  let urlsTemporarias = [];

  function baixar(blob, nome) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = nome;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  function baixarPng(svg, nome) {
    const img = new Image();
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    img.onload = () => {
      const tela = document.createElement('canvas');
      tela.width = img.naturalWidth * 2;
      tela.height = img.naturalHeight * 2;
      tela.getContext('2d').drawImage(img, 0, 0, tela.width, tela.height);
      URL.revokeObjectURL(url);
      tela.toBlob((b) => baixar(b, nome), 'image/png');
    };
    img.src = url;
  }

  async function copiar(texto, btn) {
    try {
      await navigator.clipboard.writeText(texto);
    } catch (e) {
      const t = document.createElement('textarea');
      t.value = texto;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    const original = btn.textContent;
    btn.textContent = L.ui.copiado;
    btn.classList.add('feito');
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove('feito');
    }, 1800);
  }

  function inclinar(el) {
    el.addEventListener('pointermove', (ev) => {
      const r = el.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
      el.classList.add('ativo');
      el.style.setProperty('--rx', ((x - 0.5) * 12).toFixed(2));
      el.style.setProperty('--ry', ((0.5 - y) * 10).toFixed(2));
      el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('ativo');
      el.style.setProperty('--rx', 0);
      el.style.setProperty('--ry', 0);
    });
  }

  function montarWidgets(l, avatar) {
    const ui = L.ui;
    urlsTemporarias.forEach((u) => URL.revokeObjectURL(u));
    urlsTemporarias = [];
    const pagina = `${new URL(local ? '../index.html' : '../', location.href).href}?u=${encodeURIComponent(l.login)}`;
    const cor = l.nota >= 60 ? '1d5a4c' : l.nota >= 34 ? '8f7420' : 'b81f47';
    const escudo = `[![Zoeirômetro ${l.nota}/100](https://img.shields.io/badge/${encodeURIComponent('Zoeirômetro')}-${l.nota}%2F100-${cor}?style=flat-square)](${pagina})`;

    const lista = [
      { id: 'carteirinha', svg: W.carteirinha(l, l.autor ? Object.assign({ autor: L.autor }, L.widget) : L.widget, avatar), inclina: true },
      { id: 'radar', svg: W.radar(l, L.widget) },
      { id: 'selo', svg: W.selo(l, L.widget), escudo },
    ];

    grade.innerHTML = '';
    lista.forEach((w) => {
      const [nome, desc] = ui[w.id];
      const arquivo = `zoeirometro-${w.id}`;
      const md = `[![${ui.mdAlt}](./${arquivo}.svg)](${pagina})`;
      const url = URL.createObjectURL(new Blob([w.svg], { type: 'image/svg+xml' }));
      urlsTemporarias.push(url);

      const el = document.createElement('section');
      el.className = 'widget';
      el.innerHTML = `
        <h3>${esc(nome)}</h3>
        <p>${esc(desc)}</p>
        <figure><div class="${w.inclina ? 'inclinavel' : ''}"><img src="${url}" alt="${esc(ui.previa(nome, l.login))}"></div></figure>
        <div class="acoes">
          <button type="button" data-a="svg">${esc(ui.baixarSvg)}</button>
          <button type="button" data-a="png">${esc(ui.baixarPng)}</button>
          <button type="button" data-a="md">${esc(ui.copiar)}</button>
          ${w.escudo ? `<button type="button" data-a="escudo">${esc(ui.semArquivo)}</button>` : ''}
        </div>
        <code class="markdown">${esc(md)}</code>
        ${w.escudo ? `<p>${esc(ui.semArquivoNota)}</p>` : ''}`;

      el.querySelector('.acoes').addEventListener('click', (ev) => {
        const b = ev.target.closest('button');
        if (!b) return;
        if (b.dataset.a === 'svg') baixar(new Blob([w.svg], { type: 'image/svg+xml' }), arquivo + '.svg');
        if (b.dataset.a === 'png') baixarPng(w.svg, arquivo + '.png');
        if (b.dataset.a === 'md') copiar(md, b);
        if (b.dataset.a === 'escudo') copiar(w.escudo, b);
      });

      const inc = el.querySelector('.inclinavel');
      if (inc && !semMovimento) inclinar(inc);
      grade.appendChild(el);
    });
  }

  function mostrar() {
    const { dados, avatar, agora } = ultimo;
    const l = Z.analisar(dados.user, dados.repos, agora, L);
    laudoEl.innerHTML = htmlLaudo(l, dados.user, agora);
    montarWidgets(l, avatar);
    document.title = L.ui.tituloDoc(l.login, l.nota);
    animarChegada(l);
    return l;
  }

  // aceita o usuário puro, @usuario ou um link colado (perfil, repositório ou Pages)
  function extrairUsuario(texto) {
    const t = texto.trim();
    const link = t.match(/^(?:https?:\/\/)?(?:www\.)?github\.com\/(?:orgs\/)?([^\/?#\s]+)/i);
    if (link) return link[1];
    const pages = t.match(/^(?:https?:\/\/)?([a-z\d-]+)\.github\.io(?:[\/?#]|$)/i);
    if (pages) return pages[1];
    return t.replace(/^@/, '');
  }

  campo.addEventListener('input', () => {
    if (!/[\/@\s]/.test(campo.value)) return;
    const limpo = extrairUsuario(campo.value);
    if (limpo !== campo.value) campo.value = limpo;
  });

  let consulta = 0;

  async function emitir(login) {
    login = extrairUsuario(login);
    if (!/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(login)) {
      avisar(L.ui.erroInvalido, true);
      campo.focus();
      return;
    }
    const minha = ++consulta;
    campo.value = login;
    botao.disabled = true;
    botao.textContent = L.ui.emitindo;
    let i = 0;
    avisar(L.ui.espera[0]);
    const relogio = setInterval(() => avisar(L.ui.espera[++i % L.ui.espera.length]), 900);

    try {
      const dados = await buscarPerfil(login);
      const avatar = await avatarEmbutido(dados.user.avatar_url);
      if (minha !== consulta) return;

      if (dados.novo && location.hostname.endsWith('github.io')) contar('hit');
      ultimo = { dados, avatar, agora: Date.now() };
      resultado.hidden = false;
      const l = mostrar();
      trocarFirma(l.semente);

      const url = new URL(location.href);
      url.searchParams.set('u', l.login);
      history.replaceState(null, '', url);
      avisar(L.ui.emitido(l.login));
      laudoEl.scrollIntoView({ behavior: semMovimento ? 'auto' : 'smooth', block: 'start' });
    } catch (e) {
      if (minha !== consulta) return;
      if (e instanceof Falha) {
        avisar(e.texto, true);
      } else {
        avisar(L.ui.erroGeral, true);
        console.error(e);
      }
    } finally {
      clearInterval(relogio);
      if (minha === consulta) {
        botao.disabled = false;
        botao.textContent = L.ui.emitir;
      }
    }
  }

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    emitir(campo.value);
  });

  desenharFirma(Z.hash('zoeirometro'));
  contar('get');

  const inicial = new URLSearchParams(location.search).get('u');
  if (inicial) emitir(inicial);
})();
