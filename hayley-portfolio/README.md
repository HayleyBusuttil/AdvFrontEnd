# Hayley Busuttil – Professional Portfolio

A React + TypeScript portfolio built for the Advanced Front-End Development assignment.

**Live site:** https://hayleybusuttil.github.io/AdvFrontEnd/

## Getting started

```bash
git clone https://github.com/HayleyBusuttil/AdvFrontEnd.git
cd AdvFrontEnd/hayley-portfolio
npm install
cp .env.example .env.local   # then add your Formspree URL
npm run dev
```

## Scripts

| Command                | What it does                              |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Start the development server              |
| `npm run build`        | Type-check and build for production       |
| `npm run preview`      | Preview the production build              |
| `npm run lint`         | Run ESLint                                |
| `npm run format`       | Format the code with Prettier             |
| `npm run test:run`     | Run the unit and component tests (Vitest) |
| `npm run test:stories` | Run every Storybook story as a test       |
| `npm run storybook`    | Open Storybook on port 6006               |

## Environment variables

| Variable                | Purpose                                 |
| ----------------------- | --------------------------------------- |
| `VITE_CONTACT_ENDPOINT` | Formspree URL the contact form posts to |

Locally it lives in `.env.local`, which git ignores. For the live site it is stored as a GitHub Actions secret.

## Technology Stack

| Technology        | Version |
| ----------------- | ------- |
| React             | 19.3.1  |
| React DOM         | 19.3.1  |
| Vite              | 8.4.1   |
| Vite React Plugin | 6.3.1   |
| Redux Toolkit     | 2.16.0  |
| React Redux       | 9.3.1   |
| React Router DOM  | 7.18.7  |
| GSAP React        | 2.1.2   |
| Lenis             | 1.3.30  |
| Lucide React      | 1.88.0  |
| TypeScript        | 6.0.3   |
| Vitest            | 5.1.2   |
| Storybook         | 11.0.6  |

## React Compiler Configuration

React Compiler is disabled in this project in accordance with the Advanced Front-End Development assessment requirements.

The project uses the standard Vite React plugin without React Compiler integration.

The `vite.config.ts` configuration is:

```ts
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// React Compiler is NOT enabled: react() is used without the compiler plugin.
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  plugins: [react()],
  // test: { ... } Vitest configuration (see vite.config.ts)
});
```

The absence of the React Compiler Babel plugin was verified using:

```bash
npm list babel-plugin-react-compiler
```

The command returned `(empty)`, confirming that the package is not installed.

React Compiler will remain disabled in both baseline and optimised versions used for performance comparisons.

## Project structure

| Folder                   | Contents                                                        |
| ------------------------ | --------------------------------------------------------------- |
| `src/pages`              | Route-level pages (lazy-loaded)                                 |
| `src/sections`           | Page sections, e.g. Hero, Journey                               |
| `src/components`         | Reusable UI components, each with CSS module, tests and stories |
| `src/store`              | Redux Toolkit store and slices (theme, projects, contact)       |
| `src/services`           | Data and API calls (projects, Formspree)                        |
| `src/hooks`, `src/utils` | Custom hooks and helpers                                        |
| `docs`                   | Technical report and performance log                            |

## Deployment

Every push to `master` runs GitHub Actions, which lints, tests and builds the site, then deploys it to GitHub Pages.

## Documentation

- [Technical report](docs/technical-report.md)
- [Performance log and case studies](docs/performance.md)
