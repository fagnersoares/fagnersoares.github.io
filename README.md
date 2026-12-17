# fagnersoares.github.io

Site de portfólio e serviços de **Fagner Soares Automação**: automação e sistemas para pequenos negócios.

🔗 https://fagnersoares.github.io

## Stack

- React 19 + Vite 7
- CSS puro (sem framework de UI), ícones em SVG inline
- Deploy automático no GitHub Pages via GitHub Actions

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist/
```

## Editar conteúdo

- `src/config.js`: número do WhatsApp, mensagem pronta, LinkedIn, GitHub e links da Google Play
- `src/data.js`: textos dos serviços, projetos e etapas
- `public/img/`: prints dos projetos (proporção 3:2, ex.: 1200×800)

## Publicação

1. Em **Settings → Pages**, em *Source*, escolha **GitHub Actions**.
2. Cada push na branch `main` gera o build e publica o site.
