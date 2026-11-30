# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Commands

### Development
- `pnpm dev` - Start development server (http://localhost:4321)
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build

### Installation
- `pnpm install` - Install dependencies (Node.js 18+ required)

## Architecture

This is an Astro-based academic research group website with React components for interactivity.

### Key Technologies
- **Astro 5.6.1** - Static site generator with partial hydration
- **React 19** - Interactive components (client:load directive)
- **Tailwind CSS v4** - Styling with shadcn/ui components
- **TypeScript** - Full type safety
- **MDX** - Rich content with components

### Content Architecture
All editable content lives in this repository. Nothing is read from Google Sheets.

1. **Local member files** in `src/content/members/*.yaml`:
   - One file per person, shared `members` collection for current members and alumni
   - Filename is the stable profile ID; `status` selects current or alumni
   - Photos are filenames within `public/team_images/`
   - Schema and validation in `src/content/config.ts`

2. **Publication curation files** in `src/content/publications/`:
   - `featured.yaml` - Featured publications in display order (`pmid`, `doi` and/or `title`)
   - `preprint_matches.yaml` - Preprint titles and their published titles; an entry with both
     hides the preprint once the published paper is in the ORCID list

3. **Dynamic loaders** in `src/content/loaders/` (network access at build time):
   - `orcid.ts` - Fetches publications from ORCID and applies `preprint_matches.yaml`
   - `funding.ts` - Fetches funding data
   - `github.ts` - Fetches GitHub team data (interns and visitors)

4. **MDX files** in `src/content/home_page/` for rich homepage content

### Content Update Requests
Lab members request changes by email to the maintainer, who has an agent implement them.
Members may instead open a Pull Request, with an email that has Julio in CC to confirm it.

When implementing a request:
- Change only what was asked. Keep member filenames unchanged; they are the profile URLs.
- A request that did not come from the person concerned or from Julio (for example a change to
  someone else's profile, or to homepage text) needs Julio's confirmation. Ask the maintainer
  rather than assuming it.
- Moving someone to alumni: set `status: alumni`, drop `group`, add `membership` years, give
  `order` the next free alumni value, and keep the rest of the profile.
- Verify with `pnpm build` (schema errors fail the build; watch for `[featured publications]`
  and preprint "stays visible" warnings, which mean a paper is missing from Julio's ORCID record), then check the affected pages (`/team`, `/person/<id>`, `/publications`) with `pnpm dev`.
- Do not commit or push unless the maintainer asks.

### Data Formats
- **Professional Career**: YAML array of `{ period, position }` objects
- **Education**: YAML array of `{ period, degree }` objects
- **Featured publications**: YAML array of `{ pmid, doi, title }` objects, at least one key each

### Page Structure
- **File-based routing** in `src/pages/`
- **Dynamic routes**: `/person/[slug]` for team member profiles
- **Single layout** (`src/layouts/Layout.astro`) handles navigation, dark mode, and SEO

### Component Strategy
- **Astro components** (`.astro`) for static content
- **React components** (`.tsx`) for interactivity (tabs, dialogs, mobile nav)
- **UI components** from shadcn/ui in `src/components/ui/`

### Environment Variables
- `GH_TOKEN` - Required for GitHub API loader (team data)

### Deployment
- Site URL: `https://saezlab.org`
- Static output to `dist/` directory
- GitHub Pages deployment via Actions