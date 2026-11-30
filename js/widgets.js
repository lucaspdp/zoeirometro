(function (root) {
  'use strict';

  const COR = {
    mesa: '#0c2427',
    mesa2: '#14393b',
    papel: '#e2ead6',
    tinta: '#12302e',
    carmim: '#b81f47',
    ouro: '#c9a544',
    ouroClaro: '#e6cf8a',
  };
  const SERIFA = "Georgia, 'Times New Roman', serif";
  const SEM = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cortar = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);

  function faixa(cx, cy, R, amp, n, m, camadas, pontos) {
    const out = [];
    for (let k = 0; k < camadas; k++) {
      const fase = (k / camadas) * Math.PI * 2;
      let d = '';
      for (let i = 0; i < pontos; i++) {
        const t = (i / pontos) * Math.PI * 2;
        const r = R + amp * Math.sin(n * t + fase) + amp * 0.35 * Math.sin(m * t - fase * 2);
        d += (i ? 'L' : 'M') + (cx + r * Math.cos(t)).toFixed(1) + ' ' + (cy + r * Math.sin(t)).toFixed(1);
      }
      out.push(d + 'Z');
    }
    return out;
  }

  function partesRosacea(semente, cx, cy, R, opt) {
    const o = Object.assign({ camadas: 10, pontos: 300, cor: COR.ouro, espessura: 0.6, miolo: true }, opt);
    const n = 6 + (semente % 7);
    const m = n * 2 + 1 + ((semente >>> 5) % 4);
    const n2 = n + 3 + ((semente >>> 9) % 5);
    const giro = (semente >>> 13) % 360;
    const g = (ds, op) =>
      `<g fill="none" stroke="${o.cor}" stroke-width="${o.espessura}" opacity="${op}" transform="rotate(${giro} ${cx} ${cy})">${ds.map((d) => `<path d="${d}"/>`).join('')}</g>`;
    const partes = [
      g(faixa(cx, cy, R * 0.84, R * 0.14, n, m, o.camadas, o.pontos), 0.9),
      g(faixa(cx, cy, R * 0.55, R * 0.1, n2, n2 * 2 - 1, o.camadas, o.pontos), 0.75),
    ];
    if (o.miolo) partes.push(g(faixa(cx, cy, R * 0.3, R * 0.08, n, n + 2, Math.ceil(o.camadas / 2), o.pontos), 0.6));
    return partes;
  }

  function rosacea(semente, cx, cy, R, opt) {
    return partesRosacea(semente, cx, cy, R, opt).join('');
  }

  function abrirSvg(w, h, titulo) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(titulo)}"><title>${esc(titulo)}</title>`;
  }

  function carteirinha(l, t, avatarDataUri) {
    const W = 600, H = 340;
    const titulo = `${t.dono(l.login)}: ${l.nota}/100, ${l.titulo}`;
    let s = abrirSvg(W, H, titulo);
    s += `<defs>
<linearGradient id="fundo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${COR.mesa2}"/><stop offset="1" stop-color="${COR.mesa}"/></linearGradient>
<clipPath id="cartao"><rect width="${W}" height="${H}" rx="20"/></clipPath>
<clipPath id="foto"><circle cx="70" cy="104" r="38"/></clipPath>
</defs>`;
    s += `<g clip-path="url(#cartao)"><rect width="${W}" height="${H}" fill="url(#fundo)"/>`;
    s += `<g opacity="0.5">${rosacea(l.semente, 472, 128, 150, { camadas: 8, pontos: 220, espessura: 0.5 })}</g>`;
    s += `<rect x="0" y="252" width="${W}" height="88" fill="${COR.mesa}" opacity="0.72"/></g>`;
    s += `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="19" fill="none" stroke="${COR.ouro}" stroke-opacity="0.55"/>`;

    s += `<text x="32" y="42" font-family="${SERIFA}" font-style="italic" font-size="19" fill="${COR.ouroClaro}">Zoeirômetro</text>`;
    s += `<text x="${W - 32}" y="42" text-anchor="end" font-family="${SEM}" font-size="11" fill="${COR.papel}" fill-opacity="0.6">${t.protocolo} ${esc(l.protocolo)}</text>`;

    s += `<circle cx="70" cy="104" r="40" fill="none" stroke="${COR.ouro}"/>`;
    if (avatarDataUri) {
      s += `<image href="${avatarDataUri}" x="32" y="66" width="76" height="76" clip-path="url(#foto)" preserveAspectRatio="xMidYMid slice"/>`;
    } else {
      s += `<circle cx="70" cy="104" r="38" fill="${COR.mesa}"/><text x="70" y="117" text-anchor="middle" font-family="${SERIFA}" font-size="38" fill="${COR.ouroClaro}">${esc(l.login[0].toUpperCase())}</text>`;
    }
    s += `<text x="126" y="98" font-family="${SERIFA}" font-size="25" fill="${COR.papel}">${esc(cortar(l.nome, 19))}</text>`;
    s += `<text x="126" y="121" font-family="${SEM}" font-size="14" fill="${COR.papel}" fill-opacity="0.7">@${esc(l.login)}</text>`;

    if (t.autor) s += `<text x="126" y="141" font-family="${SERIFA}" font-style="italic" font-size="13" fill="${COR.ouroClaro}">${esc(t.autor.pedido)}</text>`;
    s += `<text x="32" y="186" font-family="${SERIFA}" font-style="italic" font-size="21" fill="${COR.ouroClaro}">${esc(l.titulo)}</text>`;
    const cw = l.carimbo.length * 8.4 + 28;
    s += `<g transform="rotate(-4 ${32 + cw / 2} 218)"><rect x="32" y="202" width="${cw.toFixed(0)}" height="30" rx="4" fill="none" stroke="${COR.carmim}" stroke-width="2"/>
<text x="${(32 + cw / 2).toFixed(0)}" y="222" text-anchor="middle" font-family="${SERIFA}" font-weight="bold" font-style="italic" font-size="15" fill="#e2557b">${esc(l.carimbo)}</text></g>`;
    if (t.autor) {
      const ax = 32 + cw + 16, aw = t.autor.selo.length * 8.4 + 28;
      s += `<g transform="rotate(3 ${(ax + aw / 2).toFixed(0)} 218)"><rect x="${ax.toFixed(0)}" y="202" width="${aw.toFixed(0)}" height="30" rx="4" fill="none" stroke="${COR.ouroClaro}" stroke-width="2"/>
<text x="${(ax + aw / 2).toFixed(0)}" y="222" text-anchor="middle" font-family="${SERIFA}" font-weight="bold" font-style="italic" font-size="15" fill="${COR.ouroClaro}">${esc(t.autor.selo)}</text></g>`;
    }

    s += `<circle cx="472" cy="128" r="58" fill="${COR.mesa}" fill-opacity="0.82" stroke="${COR.ouro}"/>`;
    s += `<text x="472" y="146" text-anchor="middle" font-family="${SERIFA}" font-size="58" fill="${COR.papel}">${l.nota}</text>`;
    s += `<text x="472" y="168" text-anchor="middle" font-family="${SEM}" font-size="11" fill="${COR.papel}" fill-opacity="0.65">${t.de100}</text>`;

    l.metricas.forEach((m, i) => {
      const col = i % 4, lin = Math.floor(i / 4);
      const x = 32 + col * 138, y = 276 + lin * 34;
      s += `<text x="${x}" y="${y}" font-family="${SEM}" font-size="11" fill="${COR.papel}" fill-opacity="0.8">${esc(m.nome)}</text>`;
      s += `<text x="${x + 118}" y="${y}" text-anchor="end" font-family="${SEM}" font-size="11" font-weight="bold" fill="${COR.ouroClaro}">${m.valor}</text>`;
      s += `<rect x="${x}" y="${y + 6}" width="118" height="4" rx="2" fill="${COR.papel}" fill-opacity="0.14"/>`;
      s += `<rect x="${x}" y="${y + 6}" width="${Math.max(2, (118 * m.valor) / 100).toFixed(1)}" height="4" rx="2" fill="${COR.ouro}"/>`;
    });
    return s + '</svg>';
  }

  function selo(l, t) {
    const W = 380, H = 76;
    let s = abrirSvg(W, H, `${t.dono(l.login)}: ${l.nota}/100, ${l.carimbo}`);
    s += `<defs><clipPath id="selo"><rect width="${W}" height="${H}" rx="12"/></clipPath></defs>`;
    s += `<g clip-path="url(#selo)"><rect width="${W}" height="${H}" fill="${COR.papel}"/><rect width="92" height="${H}" fill="${COR.mesa}"/>`;
    s += rosacea(l.semente, 46, 38, 44, { camadas: 6, pontos: 160, espessura: 0.45, miolo: false });
    s += `</g><circle cx="46" cy="38" r="21" fill="${COR.mesa}" stroke="${COR.ouro}"/>`;
    s += `<text x="46" y="46" text-anchor="middle" font-family="${SERIFA}" font-size="22" fill="${COR.papel}">${l.nota}</text>`;
    s += `<text x="108" y="30" font-family="${SERIFA}" font-style="italic" font-size="14" fill="${COR.tinta}" fill-opacity="0.75">${esc(t.dono(cortar(l.login, 22)))}</text>`;
    s += `<text x="108" y="54" font-family="${SERIFA}" font-weight="bold" font-style="italic" font-size="19" fill="${COR.carmim}">${esc(l.carimbo)}</text>`;
    s += `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="11.5" fill="none" stroke="${COR.tinta}" stroke-opacity="0.35"/>`;
    return s + '</svg>';
  }

  function radar(l, t) {
    const W = 470, H = 420, cx = 235, cy = 214, R = 128;
    const ms = l.metricas;
    const pt = (i, v) => {
      const a = (i / ms.length) * Math.PI * 2 - Math.PI / 2;
      return [cx + ((R * v) / 100) * Math.cos(a), cy + ((R * v) / 100) * Math.sin(a)];
    };
    const poli = (v) => ms.map((m, i) => pt(i, typeof v === 'number' ? v : m.valor).map((n) => n.toFixed(1)).join(',')).join(' ');
    let s = abrirSvg(W, H, `${t.dono(l.login)}: ${l.metricas.map((m) => `${m.nome} ${m.valor}`).join(', ')}`);
    s += `<rect width="${W}" height="${H}" rx="20" fill="${COR.mesa}"/>`;
    s += `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="19" fill="none" stroke="${COR.ouro}" stroke-opacity="0.55"/>`;
    s += `<text x="24" y="36" font-family="${SERIFA}" font-style="italic" font-size="17" fill="${COR.ouroClaro}">${esc(t.dono(cortar(l.login, 24)))}</text>`;
    [25, 50, 75, 100].forEach((v) => {
      s += `<polygon points="${poli(v)}" fill="none" stroke="${COR.papel}" stroke-opacity="${v === 100 ? 0.35 : 0.14}"/>`;
    });
    ms.forEach((m, i) => {
      const [x, y] = pt(i, 100);
      s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${COR.papel}" stroke-opacity="0.14"/>`;
    });
    s += `<polygon points="${poli()}" fill="${COR.ouro}" fill-opacity="0.28" stroke="${COR.ouroClaro}" stroke-width="2" stroke-linejoin="round"/>`;
    ms.forEach((m, i) => {
      const [x, y] = pt(i, m.valor);
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${COR.ouroClaro}"/>`;
      const [lx, ly] = pt(i, 122);
      const ancora = Math.abs(lx - cx) < 8 ? 'middle' : lx > cx ? 'start' : 'end';
      s += `<text x="${lx.toFixed(1)}" y="${(ly + 1).toFixed(1)}" text-anchor="${ancora}" font-family="${SEM}" font-size="12" fill="${COR.papel}" fill-opacity="0.85">${esc(m.nome)}</text>`;
      s += `<text x="${lx.toFixed(1)}" y="${(ly + 15).toFixed(1)}" text-anchor="${ancora}" font-family="${SEM}" font-size="11" font-weight="bold" fill="${COR.ouroClaro}">${m.valor}</text>`;
    });
    s += `<text x="${W - 24}" y="${H - 20}" text-anchor="end" font-family="${SERIFA}" font-size="15" fill="${COR.papel}">${t.nota(l.nota)}</text>`;
    return s + '</svg>';
  }

  const api = { rosacea, partesRosacea, carteirinha, selo, radar, esc, COR };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ZoeiraWidgets = api;
})(typeof window !== 'undefined' ? window : globalThis);
