# Project instructions

## Project overview

- This repository contains a German-language VitePress site deployed to GitHub Pages.
- Markdown pages live in `docs/`; VitePress configuration and theme code live in `docs/.vitepress/`.
- Keep existing page URLs and navigation links stable unless the user explicitly requests a removal or URL change.

## Documentation structure

- Add a page as a Markdown file in the directory matching its topic.
- Use lowercase kebab-case for new Markdown filenames and directory names.
- The sidebar is generated recursively from files and folders. Do not add a manual sidebar entry for a new page.
- Use a `title` in Markdown frontmatter when a page needs a sidebar title. Existing pages without one use their first H1 heading as a fallback.
- Directories become nested sidebar groups. The established order for existing groups is preserved; new entries are sorted alphabetically within their group.
- The `3d-print/controller-boards/` directory is intended for controller-board documentation. Keep its established section structure and metadata when adding board pages. Do not invent hardware specifications or verification details.
- Write user-facing page content in German unless the user requests another language.

## Assets and theme

- Store images under `docs/assets/images/<topic>/` and reference them with paths relative to the Markdown file.
- Keep the existing theme conventions in `docs/.vitepress/theme/`.
- Mermaid diagrams use fenced `mermaid` blocks. Mermaid rendering, route updates, and light/dark theme handling are implemented in the VitePress config and theme.
- The documentation layout is configured to use the available screen width. Preserve responsive behavior when changing styles.

## Dependencies and commands

- Use npm and keep `package-lock.json` in sync with `package.json` when dependencies change.
- Avoid adding dependencies when the existing VitePress, Vue, or Node.js APIs can do the job.
- Available commands:

  ```sh
  npm install
  npm run docs:dev
  npm run docs:build
  npm run docs:preview
  ```

- The build output is `docs/.vitepress/dist/`. Do not edit generated output or VitePress cache files by hand.

## Commit notes

- When asked to write a commit note, write it in English.
- Summarize the diff against the last commit, including meaningful added, changed, and removed files.
- Use a short imperative subject followed by concise bullets for the main changes.