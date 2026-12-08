# Feather's Website and Documentation
> This is the repo for the Feather Framework!

## How to setup
1. Clone this repo
2. Install [Node.js](https://nodejs.org/) 20 or newer, and Yarn 1 (`npm install -g yarn`)
3. Open your terminal
4. Navigate to the project director. Eg. CD feather-website
5. Run `yarn install`
6. Run `yarn dev`
7. You should now be able to see a local version of the site running on `http://localhost:5173/`
8. To check a production build: `yarn build` then `yarn preview`

## File Structure
```
docs/
  .vitepress/
    config.js            site config: nav, sidebar groups, SEO tags, structured data
    theme/
      index.js           theme entry (extends the default VitePress theme)
      style.css          design tokens (colours, type) and docs styling
      Layout.vue         layout wrapper (theme-switch transition, 404 page)
      components/        home page sections, shared UI
      data/              module list, redirects for moved pages, build-time stats
  api/                   API reference pages (one .md per module)
  public/                static files: favicons, OG image, fonts, team avatars
  index.md               home page (code samples live here, highlighted at build time)
  api.md                 API overview
  guide.md               setup guide
  team.md                team members
```

## Adding an API page
Drop a new `.md` file into `docs/api/` with a `description:` in its frontmatter (used for SEO).
It appears in the sidebar under "More" automatically. To place it in a group, add it to
`API_GROUPS` in `docs/.vitepress/config.js`.