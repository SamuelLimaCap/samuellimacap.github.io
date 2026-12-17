// Pós-build para o GitHub Pages (site estático, sem servidor):
// - 404.html: cópia do index.html, para qualquer rota desconhecida abrir o app Angular.
// - projetos/<slug>.html: uma página por projeto, com <title> e meta tags próprias.
//   O GitHub Pages serve /projetos/<slug> a partir de projetos/<slug>.html com status 200,
//   o que ajuda buscadores e prévias de link no LinkedIn/WhatsApp.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { projetos } from '../src/app/data/projetos.ts';

const dist = 'dist/portfolio/browser';
const site = 'https://samuellimacap.github.io';
const index = readFileSync(join(dist, 'index.html'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

writeFileSync(join(dist, '404.html'), index);
mkdirSync(join(dist, 'projetos'), { recursive: true });

for (const p of projetos) {
  const titulo = esc(`${p.nome} · Samuel de Lima Capusesera`);
  const desc = esc(p.resumo);
  // og.jpg (1200x630) é opcional: prévias de link não aceitam webp em todo lugar.
  const og = existsSync(join('public', 'prints', p.slug, 'og.jpg'));
  let html = index
    .replace(/<title>.*?<\/title>/, `<title>${titulo}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${desc}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${titulo}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${desc}`);
  if (og) {
    html = html.replace(/(<meta property="og:image" content=")[^"]*/, `$1${site}/prints/${p.slug}/og.jpg`);
  }
  writeFileSync(join(dist, 'projetos', `${p.slug}.html`), html);
}

console.log(`404.html + ${projetos.length} páginas de projeto geradas em ${dist}`);
