# Matthew Hamilton — CV (Angular)

**Repository:** [github.com/MatthewTHamilton/angular-cv](https://github.com/MatthewTHamilton/angular-cv)

Personal CV site built with **Angular 22**: paginated sections, section dropdown navigation, light/dark theme, and a typed CV content model in one place (`src/app/data/cv.ts`).

Part of a small **multi-framework** experiment—the same résumé is planned in React and Vue so employers can compare how the product is structured in each stack.

## Quick start

```bash
npm install
npm start
```

Open [http://localhost:4200/](http://localhost:4200/).

## Scripts

| Command        | Purpose                          |
|----------------|----------------------------------|
| `npm start`    | Dev server with hot reload       |
| `npm run build`| Production build → `dist/`       |
| `npm test`     | Unit tests (Vitest)              |

## Project layout

| Path | What it is |
|------|------------|
| `src/app/data/cv.ts` | All CV copy and structure (edit here first) |
| `src/app/cv/` | Section components and pagination |
| `src/app/shell/` | Header, theme toggle, section menu |
| `public/` | Icons, web app manifest |

## Author

**Matthew Hamilton** — full stack developer (frontend-leaning), remote/hybrid.

- [GitHub](https://github.com/MatthewTHamilton)
- [LinkedIn](https://www.linkedin.com/in/matthew-hamilton-5461282a1/)
- [Email](mailto:work.hamiltonhealthandfitness@gmail.com)