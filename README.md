# Portfólio v2: Samuel de Lima Capusesera

Site pessoal em Angular, publicado no GitHub Pages em https://samuellimacap.github.io/.

## Rodar localmente

```bash
npm install
npx ng serve          # desenvolvimento em http://localhost:4200
npm run build:pages   # build de produção em dist/portfolio/browser
```

`build:pages` roda `ng build` e depois `scripts/gerar-paginas.mjs`. O script gera:

- `404.html`, para que rotas como `/projetos/pedagio` funcionem no GitHub Pages;
- `projetos/<slug>.html`, uma página por projeto com título e meta tags próprios.

## Publicar

O workflow `.github/workflows/deploy.yml` faz build e deploy a cada push na `main`.
Em *Settings → Pages*, escolha **Source: GitHub Actions**.

## Onde ficam os conteúdos

| O quê | Arquivo |
| --- | --- |
| Dados do currículo (resumo, experiência, skills, formação, contatos) | `src/app/data/perfil.ts` |
| Projetos | `src/app/data/projetos.ts` |
| Prints dos projetos | `public/prints/<slug>/` |
| Fundos das seções, foto e logos | `public/imgs/` |

### Adicionar um projeto

1. Crie uma entrada em `projetos` (`src/app/data/projetos.ts`) com um `slug` único.
2. Coloque as prints em `public/prints/<slug>/`.
3. Liste cada print no campo `prints` do projeto, usando o nome do arquivo sem extensão.

Cada print precisa de dois arquivos: `<nome>.webp` (imagem cheia) e `<nome>-thumb.webp` (miniatura 640x400):

```bash
convert original.png -resize '1600x>' -quality 80 public/prints/<slug>/<nome>.webp
convert original.png -resize 640x400^ -gravity north -extent 640x400 -quality 80 public/prints/<slug>/<nome>-thumb.webp
```

Opcional: `public/prints/<slug>/og.jpg` (1200x630) vira a imagem de preview do link do projeto.

### Trocar os fundos

Substitua os arquivos em `public/imgs/` mantendo os nomes:
`bg-hero.jpg`, `bg-sobre.jpg`, `bg-trabalho.jpg`, `bg-projetos.jpg`, `bg-formacao.jpg`, `bg-contato.jpg`.
Os fundos atuais são pixel art gerada no perchance.ai.
