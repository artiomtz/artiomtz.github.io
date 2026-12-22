# Artiom Tsimkin | Software Engineer Portfolio

Personal portfolio showcasing my professional experience, featured engineering work, personal projects, technical skills, education, and ways to get in touch.

**Live site:** [artiomtsimk.in](https://artiomtsimk.in)
**Source:** [artiomtz.github.io](https://github.com/artiomtz/artiomtz.github.io)

## About

I'm Artiom Tsimkin, a software engineer based in Toronto, Canada. This site presents my experience working on enterprise applications, backend and distributed systems, cloud infrastructure, robotics, and embedded software.

## Features

- **Single-page navigation** with smooth scrolling, active-section highlighting, and a responsive mobile menu.
- **Home / Hero** with a code-editor-inspired introduction, resume download, and social links.
- **About** with an overview of skills across frontend, backend, data/cloud, and DevOps.
- **Professional Experience** with an expandable timeline of responsibilities and technologies.
- **Featured Projects** with detail dialogs covering technologies and engineering contributions.
- **Personal Projects** with repository links and GitHub star counts.
- **Education** highlighting academic background.
- **Contact** with direct links and location information.
- **Dark visual theme** with centralized semantic colors, subtle gradients, glass effects, and motion.
- **SEO and sharing metadata**, including Open Graph/Twitter images, canonical URL, sitemap, robots rules, and JSON-LD structured data.

## Tech stack

| Area       | Technologies                             |
| ---------- | ---------------------------------------- |
| Framework  | Next.js (App Router), React              |
| Language   | TypeScript                               |
| Styling    | Tailwind CSS v4, custom CSS theme tokens |
| Animation  | Framer Motion / Motion, react-scroll     |
| Icons      | Lucide React, React Icons                |
| Hosting    | GitHub Pages, static export              |
| Deployment | GitHub Actions                           |

The site is **statically exported**. It doesn't require a running Next.js server in production.

## SEO and structured data

The portfolio includes:

- Site-level title, description, canonical URL, and social preview metadata.
- `robots.txt` and `sitemap.xml` generated as static routes.
- JSON-LD entities for the portfolio website, profile, person, and project list.
- A social preview image from `public/portfolio_hero_section.png`.

Schema identifiers such as `https://artiomtsimk.in/#person` identify structured-data entities. They **do not need** to correspond to navigable sections or routes.

## Deployment

This portfolio is designed for **GitHub Pages**.

`next.config.ts` enables static export (`output: 'export'`) and uses unoptimized Next.js images to support static hosting. The deployment workflow builds the site and publishes the generated `out/` directory to GitHub Pages.

## Contact

- [Personal website](https://artiomtsimk.in)
- [LinkedIn](https://www.linkedin.com/in/artiom-tsimkin)
- [GitHub](https://github.com/artiomtz)

## License

Licensed under the [MIT License](LICENSE.md).
