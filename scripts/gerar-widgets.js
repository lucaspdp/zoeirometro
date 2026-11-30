#!/usr/bin/env node
// Gera os três widgets fora do navegador. Usado pela action (action.yml), mas roda sozinho:
//   node scripts/gerar-widgets.js <usuario> [idioma] [pasta]
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const Z = (globalThis.Zoeirometro = require(path.join(raiz, 'js/engine.js')));
['pt', 'en', 'es'].forEach((c) => require(path.join(raiz, `js/i18n/${c}.js`)));
const W = require(path.join(raiz, 'js/widgets.js'));

const usuario = (process.argv[2] || process.env.ZR_USUARIO || '').replace(/^@/, '');
const idioma = process.argv[3] || process.env.ZR_IDIOMA || 'pt';
const pasta = process.argv[4] || process.env.ZR_PASTA || '.';
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

function sair(msg) {
  console.error(msg);
  process.exit(1);
}

if (!/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(usuario)) sair('Informe um usuário do GitHub válido.');
const L = Z.idiomas[idioma];
if (!L) sair(`Idioma "${idioma}" não existe. Use pt, en ou es.`);

async function api(caminho) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'zoeirometro' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const r = await fetch('https://api.github.com' + caminho, { headers });
  if (r.status === 404) sair(`O usuário ${usuario} não existe no GitHub.`);
  if (!r.ok) sair(`A API do GitHub respondeu ${r.status} em ${caminho}.`);
  return r.json();
}

async function avatar(url) {
  try {
    const r = await fetch(url + (url.includes('?') ? '&' : '?') + 's=160');
    if (!r.ok) return null;
    const tipo = r.headers.get('content-type') || 'image/png';
    return `data:${tipo};base64,${Buffer.from(await r.arrayBuffer()).toString('base64')}`;
  } catch (e) {
    return null;
  }
}

(async () => {
  const user = await api(`/users/${usuario}`);
  const repos = [];
  for (let p = 1; p <= 5; p++) {
    const lote = await api(`/users/${usuario}/repos?type=owner&sort=full_name&per_page=100&page=${p}`);
    repos.push(...lote);
    if (lote.length < 100) break;
  }

  const l = Z.analisar(user, repos, Date.now(), L);
  const t = l.autor ? Object.assign({ autor: L.autor.widget }, L.widget) : L.widget;
  const arquivos = {
    'zoeirometro-carteirinha.svg': W.carteirinha(l, t, await avatar(user.avatar_url)),
    'zoeirometro-radar.svg': W.radar(l, L.widget),
    'zoeirometro-selo.svg': W.selo(l, L.widget),
  };

  fs.mkdirSync(pasta, { recursive: true });
  for (const [nome, svg] of Object.entries(arquivos)) fs.writeFileSync(path.join(pasta, nome), svg + '\n');
  console.log(`${l.login}: ${l.nota}/100, ${l.titulo}. Widgets em ${path.resolve(pasta)}`);
})().catch((e) => sair(e.stack || String(e)));
