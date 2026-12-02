# My Portfolio

![CI](https://github.com/PedroPVega/my-portfolio/actions/workflows/ci.yml/badge.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-green)

Personal portfolio: projects, skills and experience in a fast, accessible, fully typed site.

**[Live site →](https://ppvf-portfolio.netlify.app)**

## Features

- **Content separated from UI.** Projects, skills and experience live in typed data files, so updating the site never touches components.
- **Accessible by design.** Semantic landmarks, visible focus styles, keyboard navigation, and `jsx-a11y` linting.
- **Responsive** from small phones to wide desktops.

## Tech stack

| Area | Choice |
|---|---|
| Framework | React with TypeScript (strict mode) |
| Build tool | Vite |
| Styling | CSS Modules and CSS variables (design tokens) |
| Linting | ESLint (flat config, type-checked rules, `jsx-a11y`) |
| Formatting | Prettier |
| Testing | Vitest and Testing Library |
| Git hooks | Husky and lint-staged |
| CI | GitHub Actions |
| Hosting | Netlify |

## Quality

| Lighthouse (production build) | Score |
|---|---|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |

Every push and pull request runs formatting, linting, type-checking, tests and a production build in CI.

## Getting started

**Prerequisites:** Node.js 22 or later and npm.

```bash
git clone https://github.com/PedroPVega/my-portfolio.git
cd my-portfolio
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

### Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run test` | Run the test suite once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Lint the project |
| `npm run lint:fix` | Lint and auto-fix |
| `npm run typecheck` | Type-check without emitting files |
| `npm run format` | Format all files with Prettier |
| `npm run format:check` | Check formatting without changing files |

A pre-commit hook runs ESLint and Prettier on staged files, so most issues are fixed before they reach CI.

## Project structure

```
src/
├── assets/.        # visual assets
├── components/     # generic, reusable UI
├── features/       # one folder per section: hero, projects, experience...
├── data/           # typed content: projects, skills, experience
├── styles/         # global styles
├── types/          # shared TypeScript types (interfaces)
├── test/           # test setup
├── App.module.css  # Skip to content css style
├── App.tsx         # App react component
└── main.tsx        # DOM react definition
```

Dependencies point one way: `features/` may import from `components/`, never the reverse. Each feature keeps its components, styles and tests together.

## Updating the content

All content lives in `src/data/`. To add a project:

1. Add an entry to `src/data/projects.ts`.
2. Run `npm run typecheck`. A wrong or missing field fails at compile time.

Wrapping text in `**double asterisks**` makes it render in bold.

## Deployment

The site is deployed on Netlify, which builds from `main` with `npm run build` and publishes `dist/`. Pull requests get automatic deploy previews.

## License

Code released under the [MIT License](LICENSE). Written content under src/data and src/assets are not licensed for reuse

## Contact

- Email: pedrop.vegaf@gmail.com