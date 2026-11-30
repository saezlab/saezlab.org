# Saez Lab Website

A modern, fast, and maintainable website for the Saez Lab built with Astro, React, and Tailwind CSS.

## Features

- 🚀 Built with [Astro](https://astro.build)
- 💅 Styled with [Tailwind CSS](https://tailwindcss.com)
- 🎨 UI components from [shadcn/ui](https://ui.shadcn.com)
- 📱 Fully responsive design
- 📝 Content management with MDX
- 🔍 SEO optimized
- ⚡ Fast performance with static generation

## Project Structure

```
src/
├── components/    # React components
├── content/       # Content files (YAML, MDX, JSON)
├── layouts/       # Layout components
├── pages/         # Astro pages
├── styles/        # Global styles
└── lib/           # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/saezlab/saezlab.org.git
   cd saezlab.org
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   # Create .env file
   echo "GH_TOKEN=your_github_personal_access_token" > .env
   ```
   The `GH_TOKEN` is required for fetching GitHub team data. [Create a token here](https://github.com/settings/personal-access-tokens/new). Create a "classic" token, as this token is not for the repo, but to fetch internal data of the organization. When setting the permissions, select the items under the "org" scope.

4. Start the development server:
   ```bash
   pnpm dev
   ```

5. Open [http://localhost:4321](http://localhost:4321) in your browser.

## Requesting a Change

All editable content lives in this repository; nothing is read from Google Sheets any more.

1. **Email the website maintainer** (Jonathan Schaul, address on the [team page](https://saezlab.org/team))
   with the change you need: a new or updated profile, a photo, a featured publication, a text fix.
   The change is implemented and checked for you. This is the preferred route.
2. **Open a Pull Request** on this repository if you prefer to make the change yourself. Please also
   send an email with Julio in CC so the change can be confirmed before it is merged.

Publications and funding update themselves from ORCID once a week; they only need a request when
something is missing or wrong.

## Content Management

This section is the reference for whoever implements a change.

### Team Members

Edit one file per person in `src/content/members/`. These files are the source of truth for
current members and alumni. They were initially exported from the `current` and `alumni`
Google Sheets tabs on 2026-09-07 (43 current members and 66 alumni).
The older `src/content/_team/team.json` and `_scripts/team_*.tsv` are historical files,
not active content sources.

```yaml
name: Alex Example
status: current
role: Postdoctoral Fellow
group: postdocs
order: 10
image: alex-example.jpg
description: >-
  Alex develops computational methods for analysing biological data.
research_interests: Single-cell analysis and multi-omics integration.
email: alex@example.org
professional_career:
  - period: "2023–present"
    position: Postdoctoral Fellow, Example Institute
education:
  - period: "2018–2023"
    degree: PhD in Computational Biology
```

- The filename (without `.yaml`) is the stable profile URL: `alex-example.yaml` gives
  `/person/alex-example`. Keep filenames unchanged when editing display names. Existing
  filenames preserve the previous URLs, including accents and punctuation.
- Required fields: `name`, `status` (`current` or `alumni`), and `role`.
- Current members also require `group`: `group-leader`, `administration`, `staff-scientists`,
  `postdocs`, `phd-students`, or `associated-members`. `role` is the displayed title.
- Photos are filenames within `public/team_images/`. Existing photos remain there.
- Optional fields include `description`, `research_interests`, `email`, `telephone`,
  `orcid`, `linkedin`, `professional_career`, `education`, and `membership`.
  Omit unknown fields; career and education are arrays of objects, not delimited strings.
- `order` controls placement within each group (ascending, default 1000, then name).
  Imported values preserve the sheet order. Alumni sort by end year descending, then order.
- To move someone to alumni, set `status: alumni` and add known membership years:

  ```yaml
  membership:
    start_year: 2023
    end_year: 2026
  ```

  Keep their other profile data. Alumni currently appear as summary cards without
  individual profile pages, matching the previous site behaviour.
- Membership years are optional; current start years were not available in the sheet
  and have not been inferred. Alumni years come directly from the exported durations.
- Interns and visitors still come from GitHub.

The schema in `src/content/config.ts` validates member files during development and builds.
Run `pnpm dev` to review `/team` and individual `/person/...` pages, or `pnpm build` to validate
production output. Other site collections still need network access and GitHub credentials.

### Publications

Publications are fetched from ORCID (Julio's record) at build time. Two files in
`src/content/publications/` curate that list:

- **`featured.yaml`**: the publications in the "Featured" tab, in display order. Each entry needs at
  least one of `pmid`, `doi` or `title`; always give the `doi` when there is one, because many ORCID entries carry no PMID and
  a `pmid`-only entry then matches nothing. Entries that match no publication are
  skipped with a `[featured publications]` warning in the build output.

  ```yaml
  - pmid: "42697996"
    doi: 10.1038/s41592-026-03182-y
    title: "Benchmarking biomedical foundation models"
  ```

- **`preprint_matches.yaml`**: preprints and the title of their published version. An entry counts
  as a preprint when ORCID types it as one or its DOI comes from a preprint server (bioRxiv,
  medRxiv, Research Square, Preprints.org, arXiv, ChemRxiv). Preprints are
  linked to their published paper automatically when titles and authors are similar; add an entry
  when that fails, typically because the title changed. An entry with both titles hides the preprint
  once a publication with that `published_title` is in the ORCID list; until then the preprint stays
  visible and the build prints a "stays visible" warning.

  ```yaml
  - preprint_title: "Community-based biomedical context to unlock agentic systems"
    published_title: "BioContextAI is a community hub for agentic biomedical systems."
  ```

### Software

There is no software page. The "Software" navigation item links to
[github.com/saezlab](https://github.com/saezlab), and `/software` redirects there.

### Home Page Content

The home page content is managed through MDX files in `src/content/home_page/`:

- **`mission.mdx`**: The lab's mission statement displayed on the home page
- **`research.mdx`**: Research areas and focus topics
- **`locations.mdx`**: Lab locations and contact information

These files support full MDX syntax, allowing you to use React components and Markdown together. To edit, simply modify the MDX files directly.

### Navigation

The main navigation menu is configured in `src/config/navigation.ts`. To add, remove, or reorder menu items, edit this file.

## Building for Production

To build the site for production:

```bash
pnpm build
```

The built site will be in the `dist/` directory.

## Deployment

The site can be deployed to any static hosting service. For example, to deploy to GitHub Pages:

1. Set up GitHub Actions workflow (see `.github/workflows/deploy.yml`)
2. Push to the `main` branch
3. The site will be automatically deployed to GitHub Pages

## Contributing

See [Requesting a Change](#requesting-a-change): email the maintainer, or open a Pull Request and
CC Julio on an email about it. Before opening a Pull Request, run `pnpm build` and check the pages
you touched with `pnpm dev`.
