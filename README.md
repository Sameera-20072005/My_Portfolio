# Sameera T — Portfolio

A responsive personal portfolio built with Next.js, React, TypeScript, and Tailwind CSS. It presents profile information, education, skills, projects, experience, achievements, certifications, coding profiles, and contact links. The portfolio content is maintained in `src/data/portfolio.ts`, while reusable sections and layout components are in `src/components/`.

## Requirements

- Node.js 18.18 or later
- npm

## Getting started

Clone the repository and move into the project directory, then install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The development server refreshes as you edit files.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Serve the production build locally. Run `npm run build` first. |
| `npm run lint` | Run the configured Next.js lint command. |

## Customize the portfolio

- Edit `src/data/portfolio.ts` to update personal details, biography, skills, projects, experience, education, achievements, certifications, gallery images, and profile links.
- Update components in `src/components/` and the page in `src/app/` to change the layout or sections.
- Global styles and Tailwind-related styling are in `src/app/globals.css` and `tailwind.config.js`.
- Add or replace images in `public/` and reference them with paths beginning with `/`, such as `/profile.png`.

## Production

Build the site and run the production server locally:

```bash
npm run build
npm run start
```

The production server uses port 3000 by default. Set the `PORT` environment variable to use another port.
