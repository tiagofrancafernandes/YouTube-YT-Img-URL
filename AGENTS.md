# Repository Guidelines

## Project Structure & Module Organization
- `index.html` is the Vite entry point. `base.html` was decomposed into Vue files and is no longer the app shell.
- `src/main.js` boots the app, registers Vue Router, and installs `vue3-toastify`.
- `src/router/` holds route definitions, `src/views/` holds page-level screens, and `src/components/youtube/` holds reusable UI pieces.
- `src/composables/` contains shared Vue logic, `src/utils/` contains pure helpers, and `src/styles/style.css` owns Tailwind v4 and global styles.

## Build, Test, and Development Commands
- `npm run dev` starts the local Vite dev server.
- `npm run build` runs the production build.
- `npm run preview` serves the production build locally for verification.
- `npm install` installs the npm-based dependencies; CDN usage should not be reintroduced.

## Coding Style & Naming Conventions
- Use TypeScript-friendly, explicit JavaScript with the Composition API.
- Keep indentation at 4 spaces and prefer clear, block-based control flow.
- Name Vue files in `PascalCase` for components and views, for example `ThumbnailPreview.vue` and `HomeView.vue`.
- Keep utility modules in `camelCase` file names, such as `youtube.js`.
- For Vue class bindings, prefer object syntax and array-plus-object syntax over ternary strings.

## Testing Guidelines
- There is no test suite configured yet.
- Validate changes with `npm run build` before handing off work.
- If you add tests later, keep them close to the feature and document the runner in `package.json`.

## Commit & Pull Request Guidelines
- Use short, imperative commit messages written as if by the repository owner.
- Keep commits focused on one change set, such as `refactor: split thumbnail view into components`.
- Pull requests should summarize the structural change, list any dependency updates, and include screenshots or notes when UI changes are involved.

## Architecture Notes
- Keep shared YouTube URL parsing logic in `src/utils/youtube.js`.
- Keep route-driven thumbnail state in `src/composables/useYouTubeThumbnail.js`.
- Tailwind v4 is loaded from `src/styles/style.css` and configured through `vite.config.js`, not through CDN links.
