# Editing the site

Everything you can see on the site is in this folder.
**One `.md` file = one page.** Open the file, follow the comments at the top.

## I want to…

| …do this | …open this file |
|---|---|
| Change the homepage hero or about | `home.md` |
| Add or rename a navbar item | `nav.md` |
| Reorder the Activities dropdown | `nav.md` |
| Change footer links, email, or tagline | `footer.md` |
| Change the browser tab title or SEO description | `site.md` |
| Add or remove a project | `projects.md` |
| Add or remove an alum | `alumni.md` |
| Swap a university or industry logo | `alumni.md` (+ drop the image in `public/reach/universities/` or `public/reach/industry/`) |
| Add or remove an event | `events.md` |
| Swap an event image | `events.md` (+ drop the image in `public/events/`) |
| Add or remove an achievement | `achievements.md` |
| Add or remove an open-source contribution | `opensource.md` (or the linked Google Sheet) |
| Add or remove a research paper | `research.md` (or the linked Google Sheet) |
| Add or remove a startup | `startups.md` |
| Add or remove a sponsor | `support.md` |
| Edit CSR or sponsor copy | `support.md` |
| Change the Activities landing cards | `activities.md` |

## How each file works

Every file starts with a `---` line, then a few comment lines starting with
`#` explaining the file, then the actual content, then another `---`.
**The comments are the documentation** — read them, follow the templates.

Indentation matters. Use **two spaces** for each level. Do not use tabs.

## Adding an image

1. Drop the image in the right folder under `public/`:
   - Event card images → `public/events/`
   - University logos  → `public/reach/universities/`
   - Industry logos    → `public/reach/industry/`
2. Reference it in the `.md` file with a leading `/`:
   `image: /events/my-event.png`

## Allowed values

**Project tags** (used in `projects.md` — case-sensitive):
`Controls`, `Robotics`, `RL`, `Embedded`, `ML`, `Computer Vision`,
`Compilers`, `LLM`, `Computer Architecture`, `Verilog`,
`Mechanical Design`, `PCB Design`, `Operating Systems`,
`Signal Processing`, `Graphics`.

**Event categories** (used in `events.md`):
`Eklavya`, `Seminar`, `Workshop`, `SAC`.
To add a new category, also add it to the `categoryOrder:` list in the
same file.

## Live Google Sheets Integration

Three pages pull live data directly from public Google Sheets in the browser (while using their `.md` files as build-time fallbacks if a sheet is empty or unreachable):

### Research (`/activities/research`)
- **Fetcher**: `utils/fetchResearchSheet.js`
- **Fallback file**: `content/research.md`
- **Google Sheet**: `https://docs.google.com/spreadsheets/d/1pH8ifSZ9tfXk3ln0AD4JHwwXYuDtOrTW0aT52sTQ8kk/edit`
- **Formatting**: Wrap text in `**...**` (e.g. `**Author Name**`) to render it **bold** on the site. Native Google Sheets bold formatting is stripped by the CSV export.
- **Columns** (Row 1 headers, case-insensitive):
  - `Name` — paper title
  - `People List` — comma- or `|`-separated list of authors
  - `Conference/Workshop` — venue / conference / workshop name
  - `Month/Year` — publication date (e.g. `21 August 2024`, `August 2024`, or `2024`); papers are automatically sorted newest-first
  - `Paper Link` — URL to PDF or DOI (rendered as `Read paper ↗`)
  - `Website/Code Link` *(optional)* — URL to project website or repository (rendered as `Website / Code ↗`)

### Open Source (`/activities/opensource`)
- **Fetcher**: `utils/fetchOpenSourceSheet.js`
- **Fallback file**: `content/opensource.md`
- **Google Sheet**: `https://docs.google.com/spreadsheets/d/1H4D__lUpKynPVgzySGjCiX2DuA4HCj6aygi68v6M5fo/edit`
- **Columns** (Row 1 headers, case-insensitive):
  - `Contributor` — contributor name
  - `Year` — year (e.g. `2025`); entries are grouped and sorted newest-first
  - `Organization` *(optional)* — organization name
  - `Program` — program name (e.g. `GSoC`, `LFX`, `OSPP`)
  - `Description` *(optional)* — short summary of the contribution
  - `PR Link` *(optional)* — URL to pull request or final report (rendered as `PR ↗`)
  - `GitHub Link` *(optional)* — URL to contributor's GitHub profile (rendered as `GitHub ↗`)

### Alumni (`/alumni`)
- **Fetcher**: `utils/fetchAlumniSheet.js`
- **Fallback file**: `content/alumni.md`
- **Columns**: `Name`, `Year`, `Current`, `Previous`, `LinkedIn`, `GitHub` (use `|` to separate multiple roles in `Current`/`Previous`).

## FAQ

**Q: I made a change, the site didn't update.**
Save the file. The dev server reloads automatically. If you run
`npm run build` the site rebuilds from scratch.

**Q: I'm getting a parse error.**
Almost always indentation. Each level uses **two spaces**, not tabs.
Check that lists (lines starting with `-`) are aligned consistently.

**Q: My URL is being read as something weird.**
Wrap the URL in single quotes: `linkedin: 'https://...'`.

**Q: I want to delete an item — do I delete the whole entry or just blank the fields?**
Delete the whole entry (all the lines from the `- name:` line down to
the next `- name:`).
