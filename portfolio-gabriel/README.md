# Portfólio — Gabriel Biagi Souza

Landing page autoral em **React + Vite**, com animações em **GSAP** (ScrollTrigger, SplitText) e fundo do Hero em **Three.js** (shader de gradiente + film grain).

## Rodar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera /dist pronto para publicar
npm run preview  # testa o build em http://localhost:4173
```

`/dist` é estático: publique em Vercel, Netlify, GitHub Pages ou qualquer hospedagem de arquivos.

## O que preencher antes de publicar

Nenhuma informação foi inventada. Campos vazios simplesmente não aparecem no site; em `npm run dev` aparece um aviso tracejado onde falta conteúdo.

| Arquivo | O que editar |
| --- | --- |
| `src/data/profile.js` | E-mail (linha marcada com `← COLE AQUI`), LinkedIn e outras redes. GitHub já definido |
| `src/data/projects.js` | Link (`url`, marcado com `← COLE AQUI`) e tecnologias (`stack`) de cada projeto |
| `index.html` | Após publicar, troque `og:image` pela URL absoluta do domínio |

### Imagens

- `gabriel-portrait.webp`: retrato com fundo transparente (1400×1163). Se trocar por outro tamanho, atualize `width/height` em `src/sections/Hero/Hero.jsx` e `aspect-ratio` em `Hero.css`.
- `saara-odontologia.webp`, `sweets-energy.webp`, `estrata.webp`: screenshots em 1600 px de largura. Ao trocar, atualize `width/height` em `src/data/projects.js`.

## Estrutura

```
src/
  components/   Navbar, CustomCursor, Preloader, Marquee, ProjectCard,
                TechnologyBar, ShaderBackground (Three.js), Footer
  sections/     Hero, Projects, Technologies, About, Contact
  hooks/        useGsap (gsap.context com limpeza no unmount), useMediaQuery
  lib/          gsap.js (plugins + media queries), scrollTo.js
  data/         profile.js, projects.js, technologies.js
  assets/       imagens e ícones oficiais (Devicon / Simple Icons)
  styles/       global.css (tokens, fontes, grain)
public/         favicon, og-image, robots.txt (fonte Montserrat em src/assets/fonts)
```

## Decisões técnicas

- **Desempenho**: Three.js fica num chunk separado, carregado em `requestIdleCallback` depois do primeiro paint; até lá há um fallback em CSS. O shader pausa fora da tela e usa DPR reduzido no mobile.
- **Acessibilidade**: `prefers-reduced-motion` desliga marquee, parallax, scrub e o grão animado; skip link, foco visível, menu mobile com Esc/foco gerenciado, textos alternativos.
- **Mobile**: cards empilhados, ícones com nomes sempre visíveis, sem cursor personalizado e sem interações que dependam de hover.
- Animações GSAP criadas dentro de `gsap.context`/`gsap.matchMedia` e revertidas no unmount.
