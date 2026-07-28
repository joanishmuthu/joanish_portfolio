# Dev Portfolio

A single-page developer portfolio built with React, Vite, and Tailwind CSS.
Bold, color-coded sections; a typewriter hero; a code-editor-tab navbar.
Ready to deploy straight to GitHub Pages.

## Quick start

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Customize it

Almost everything you need to change lives in one file:

```
src/data/portfolio.js
```

Edit your name, bio, skills, projects, experience, socials, and email there.
No need to touch the components unless you want to change the design itself.

Other things you'll likely want to swap:

- **Resume**: drop a `resume.pdf` into `public/` and it'll be served at `/resume.pdf`
  (already linked from `profile.resumeUrl` in the data file).
- **Favicon / title**: edit `index.html`.
- **Colors**: edit the `colors` block in `tailwind.config.js`
  (`raspberry`, `gold`, `volt`, `mint`, `ink`, `paper`).
- **Fonts**: currently Space Grotesk (display), Inter (body), JetBrains Mono
  (labels/code). Swap the Google Fonts `<link>` in `index.html` and the
  `fontFamily` block in `tailwind.config.js` together.

## Project structure

```
src/
├── data/portfolio.js     # all your content — edit this first
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   ├── Experience.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Deploy to GitHub Pages

This repo ships with a GitHub Actions workflow (`.github/workflows/deploy.yml`)
that builds and deploys automatically on every push to `main`.

1. Push this project to a new GitHub repo, e.g. `github.com/you/dev-portfolio`.
2. In `vite.config.js`, set `base` to match your repo name:
   ```js
   base: '/dev-portfolio/',
   ```
   If you're deploying to a user/org page (a repo literally named
   `you.github.io`), set `base: '/'` instead.
3. In your repo on GitHub: **Settings → Pages → Source → GitHub Actions**.
4. Push to `main`. The Actions tab will show the build/deploy running.
   Your site will be live at `https://you.github.io/dev-portfolio/`.

### Manual deploy alternative

If you'd rather not use Actions, you can deploy directly from your machine:

```bash
npm run deploy
```

This uses the `gh-pages` package to push the `dist/` folder to a `gh-pages`
branch. In that case, set **Settings → Pages → Source → Deploy from a branch
→ gh-pages**.

## Tech stack

- [React](https://react.dev) + [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- Deployed via GitHub Actions to GitHub Pages

## License

Do whatever you want with this — it's your portfolio now.
