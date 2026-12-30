# Little Worlds · Personal Web Studio

Little Worlds 是一款免费的交互式个人网站设计工具。你可以从真实的网站案例中汲取灵感，自由探索不同的布局与配色，实时预览设计效果，并将自己的设计想法转化为完整的建站提示词，交给 AI 编程助手实现。
A free, interactive design studio for people who want to build a personal website with their own visual style. Explore original layout studies inspired by real sites, try different layouts and colors, preview a design, and turn your choices into a detailed prompt for a coding assistant.

## Features

- Reference gallery and curated design resource shelf
- Editable name, introduction and purpose
- Three layouts, four palette templates and custom accent colors
- Desktop and mobile preview, sections and interactions
- Editable prompt, clipboard copy and plain-text export
- Browser-local publication checklist

Little Worlds builds a **design preview and a prompt**, not the final personal website. The generated prompt can be handed to Codex or another coding assistant. No account or AI API key is needed to use this studio. Your design inputs are processed in the browser; the checklist alone is stored in local storage.

## Development

Node.js 22+ is recommended.

```bash
npm ci
npm run dev
npm test
npm run build
npm run preview
```

The production build is in `dist/`. Vite uses relative asset paths to support GitHub Pages project websites. GitHub Actions installs dependencies, tests the app, builds it and deploys the static artifact.

## Credits

Little Worlds is an independent design experiment. Linked portfolio and design resources belong to their respective creators. The layout studies are original visual interpretations, not copies of the reference sites. The fern image is attributed to Anna Atkins, National Gallery of Art public-domain collection (see the in-app footer for source).
