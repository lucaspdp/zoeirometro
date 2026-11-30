(function (root) {
  'use strict';

  const DIA = 864e5;

  // fnv-1a
  function hash(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  }

  const limitar = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
  const pl = (n, um, varios) => `${n} ${String(n) === '1' ? um : varios}`;
  const milhar = (sep) => (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);

  function levantarFatos(user, repos, agora) {
    const hoje = Math.floor(agora / DIA) * DIA; // 00h UTC
    const dias = (iso) => Math.max(0, Math.floor((hoje - Date.parse(iso)) / DIA));
    const login = user.login;

    const proprios = repos.filter((r) => !r.fork);
    const forks = repos.filter((r) => r.fork);
    const ativos = proprios.filter((r) => !r.archived);
    const porNome = (a, b) => a.name.localeCompare(b.name);
    const porEstrela = (a, b) => b.stargazers_count - a.stargazers_count || porNome(a, b);

    const estrelas = proprios.reduce((s, r) => s + r.stargazers_count, 0);
    const forksRecebidos = proprios.reduce((s, r) => s + r.forks_count, 0);

    const contagemLang = {};
    proprios.forEach((r) => {
      if (r.language) contagemLang[r.language] = (contagemLang[r.language] || 0) + 1;
    });
    const linguagens = Object.keys(contagemLang).sort(
      (a, b) => contagemLang[b] - contagemLang[a] || a.localeCompare(b)
    );

    const diasPush = proprios.map((r) => dias(r.pushed_at || r.created_at));
    const ultimoPush = diasPush.length ? Math.min(...diasPush) : null;
    const vivos12m = diasPush.filter((d) => d <= 365).length;

    const mortos = ativos
      .filter((r) => dias(r.pushed_at || r.created_at) > 730)
      .sort((a, b) => Date.parse(a.pushed_at) - Date.parse(b.pushed_at) || porNome(a, b));

    const semDescricao = ativos.filter((r) => !r.description).sort(porEstrela);
    const semLicenca = ativos.filter((r) => !r.license).sort(porEstrela);
    const semTopicos = ativos.filter((r) => !(r.topics && r.topics.length)).sort(porEstrela);
    const comSite = ativos.filter((r) => r.homepage || r.has_pages);

    const ordenadas = proprios.map((r) => r.stargazers_count).sort((a, b) => b - a);
    let h = 0;
    while (h < ordenadas.length && ordenadas[h] >= h + 1) h++;

    return {
      login,
      nome: user.name || login,
      tipo: user.type,
      seguidores: user.followers || 0,
      seguindo: user.following || 0,
      anosDeConta: Math.floor(dias(user.created_at) / 365.25),
      total: repos.length,
      totalDeclarado: user.public_repos || repos.length,
      proprios: proprios.length,
      forks: forks.length,
      ativos: ativos.length,
      estrelas,
      forksRecebidos,
      linguagens,
      nLinguagens: linguagens.length,
      linguagemPrincipal: linguagens[0] || null,
      ultimoPush,
      vivos12m,
      mortos,
      semDescricao,
      semLicenca,
      semTopicos,
      comSite: comSite.length,
      h,
      maisEstrelado: proprios.slice().sort(porEstrela)[0] || null,
      temReadmeDePerfil: repos.some((r) => r.name.toLowerCase() === login.toLowerCase()),
      vitrine: {
        nome: !!user.name,
        bio: user.bio ? (user.bio.trim().length >= 20 ? 2 : 1) : 0,
        local: !!user.location,
        site: !!user.blog,
        vinculo: !!(user.company || user.twitter_username),
        contato: !!(user.email || user.hireable),
      },
    };
  }

  const recencia = (f) => limitar(100 - ((f.ultimoPush - 7) * 100) / 358);
  const log = (n, teto) => Math.log10(1 + n) / Math.log10(1 + teto);

  const METRICAS = [
    {
      id: 'vitrine',
      peso: 15,
      calc(f) {
        const v = f.vitrine;
        return (
          (v.nome ? 15 : 0) + v.bio * 10 + (v.local ? 10 : 0) + (v.site ? 10 : 0) +
          (v.vinculo ? 10 : 0) + (v.contato ? 5 : 0) + (f.temReadmeDePerfil ? 30 : 0)
        );
      },
    },
    {
      id: 'capricho',
      peso: 15,
      calc(f) {
        if (!f.ativos) return 0;
        const fr = (lista) => 1 - lista.length / f.ativos;
        return (
          40 * fr(f.semDescricao) + 25 * fr(f.semLicenca) + 20 * fr(f.semTopicos) +
          15 * Math.min(1, f.comSite / f.ativos / 0.3)
        );
      },
    },
    {
      id: 'pulso',
      peso: 15,
      calc(f) {
        if (f.ultimoPush === null) return 0;
        return 0.5 * recencia(f) + 50 * Math.min(1, f.vivos12m / 6);
      },
    },
    {
      id: 'zeladoria',
      peso: 10,
      calc: (f) => (f.ativos ? 100 * (1 - f.mortos.length / f.ativos) : 50),
    },
    {
      id: 'fama',
      peso: 15,
      calc: (f) => 100 * Math.min(1, 0.6 * log(f.estrelas, 5000) + 0.4 * log(f.seguidores, 5000)),
    },
    {
      id: 'autoria',
      peso: 10,
      calc: (f) => (f.total ? 100 * (f.proprios / f.total) * Math.min(1, f.proprios / 5) : 0),
    },
    {
      id: 'repertorio',
      peso: 10,
      calc: (f) => [0, 35, 55, 72, 85, 100][Math.min(5, f.nLinguagens)],
    },
    {
      id: 'tracao',
      peso: 10,
      calc: (f) => 100 * Math.min(1, (f.h / 10) * 0.7 + log(f.forksRecebidos, 999) * 0.3),
    },
  ];

  const FAIXAS = [90, 75, 60, 45, 30, 15, 0];
  const AUTOR = 'lucaspdp';

  function recomendar(f, valores) {
    const recs = [];
    const add = (id, metrica, pontos, extra) => {
      const peso = METRICAS.find((m) => m.id === metrica).peso;
      recs.push({ id, metrica, extra, ganho: pontos === null ? null : Math.round((pontos * peso) / 10) / 10 });
    };
    const v = f.vitrine;
    const pessoa = f.tipo !== 'Organization';

    if (!f.temReadmeDePerfil && pessoa) add('readme', 'vitrine', 30);
    if (v.bio < 2) add('bio', 'vitrine', (2 - v.bio) * 10);
    if (!v.nome) add('nome', 'vitrine', 15);
    if (!v.local) add('local', 'vitrine', 10);
    if (!v.site) add('site', 'vitrine', 10);
    if (!v.vinculo) add('vinculo', 'vitrine', 10);
    if (!v.contato && pessoa) add('contato', 'vitrine', 5);

    if (f.ativos) {
      const falta = (lista) => lista.length / f.ativos;
      if (f.semDescricao.length) add('descricao', 'capricho', 40 * falta(f.semDescricao));
      if (f.semLicenca.length) add('licenca', 'capricho', 25 * falta(f.semLicenca));
      if (f.semTopicos.length) add('topicos', 'capricho', 20 * falta(f.semTopicos));
      const site = Math.min(1, f.comSite / f.ativos / 0.3);
      if (site < 1) add('demo', 'capricho', 15 * (1 - site), Math.ceil(f.ativos * 0.3) - f.comSite);
    }

    if (f.mortos.length) add('arquivar', 'zeladoria', 100 - valores.zeladoria);
    if (f.ultimoPush !== null && f.ultimoPush > 7) add('push', 'pulso', (100 - recencia(f)) * 0.5);
    if (f.ultimoPush !== null && f.vivos12m < 6) add('movimento', 'pulso', null);
    if (f.proprios < 5 || f.forks > f.proprios) add('autoria', 'autoria', null);
    if (f.nLinguagens < 3 && f.proprios) add('linguagem', 'repertorio', null);
    if (valores.fama < 60 || valores.tracao < 60) {
      add('divulgar', valores.fama <= valores.tracao ? 'fama' : 'tracao', null);
    }

    return recs
      .filter((r) => r.ganho === null || r.ganho >= 0.1)
      .sort((a, b) => (b.ganho === null ? -1 : b.ganho) - (a.ganho === null ? -1 : a.ganho));
  }

  function analisar(user, repos, agora, L) {
    const f = levantarFatos(user, repos, agora);
    const chave = f.login.toLowerCase();
    const valores = {};

    const metricas = METRICAS.map((m) => {
      const t = L.metricas[m.id];
      const valor = Math.round(limitar(m.calc(f)));
      valores[m.id] = valor;
      const opcoes = t.zoeira[valor < 34 ? 0 : valor < 67 ? 1 : 2];
      const frase = opcoes[hash(`${chave}:${m.id}`) % opcoes.length];
      return {
        id: m.id,
        peso: m.peso,
        valor,
        nome: t.nome,
        mede: t.mede,
        formula: t.formula,
        fato: t.fato(f),
        zoeira: typeof frase === 'function' ? frase(f) : frase,
      };
    });

    // usa os valores arredondados pra conta bater com a tabela
    const nota = Math.round(metricas.reduce((s, m) => s + m.valor * m.peso, 0) / 100);
    const faixa = L.faixas[FAIXAS.findIndex((min) => nota >= min)];

    const recs = recomendar(f, valores).map((r) => {
      const t = L.recs[r.id](f, r.extra);
      return { ganho: r.ganho, titulo: t[0], detalhe: t[1], metrica: L.metricas[r.metrica].nome };
    });
    const ganhoTotal = recs.reduce((s, r) => s + (r.ganho || 0), 0);
    const hx = hash(chave).toString(16).toUpperCase().padStart(8, '0');

    return {
      login: f.login,
      nome: f.nome,
      tipo: f.tipo,
      nota,
      titulo: faixa[0],
      carimbo: faixa[1],
      veredito: faixa[2],
      protocolo: `ZR-${hx.slice(0, 4)}-${hx.slice(4)}`,
      semente: hash(chave),
      metricas,
      recs,
      projetada: Math.min(100, Math.round(nota + ganhoTotal)),
      autor: chave === AUTOR ? { selo: L.autor.selo, nota: L.autor[nota >= 60 ? 'alta' : 'baixa'] } : null,
      fatos: f,
    };
  }

  const api = { analisar, hash, pl, milhar, idiomas: {} };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Zoeirometro = api;
})(typeof window !== 'undefined' ? window : globalThis);
