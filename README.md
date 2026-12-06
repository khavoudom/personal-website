# personal-website

The source of [khavoudom.com](https://khavoudom.com), my portfolio: who I am, the projects I've built, the tools I use, and how to reach me.

## Built with

- **Next.js 16** (App Router) and **React 19**
- **Tailwind CSS v4**
- **TypeScript**
- Space Grotesk, Inter, JetBrains Mono and Noto Sans Khmer (Google Fonts)

## Run it locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where things live

- `data/site.ts`: all the text, links, projects and skills. Edit this to update content.
- `components/`: one component per section (Header, Hero, About, Stack, Projects, Contact).
- `app/globals.css`: the design tokens (colours, fonts, breakpoints) as Tailwind theme values.
- `app/layout.tsx`: page metadata and SEO.
- `public/assets/oudom.jpg`: profile photo.
