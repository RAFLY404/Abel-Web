# Abel's portfolio

A responsive portfolio site built with React and Vite.

## Run locally

```powershell
npm install
npm run dev
```

Vite prints the local URL. Create a production build with `npm run build`, or preview it with `npm run preview`.

## Where to make changes

- **Portfolio content:** `src/data/portfolio.js` contains the profile, biography, strengths, navigation, interests, focus groups, and contact links.
- **Project cards:** `src/data/projects.json` contains the project details. Copy an object in the array to add another card.
- **Page sections:** `src/components/` contains one component per section. `src/App.jsx` assembles those sections.
- **Styling:** `src/styles.css` contains the shared design tokens, component styles, and responsive breakpoints.
- **Profile image:** replace `public/profile.png`. It is displayed in grayscale to match the theme.
- **Page metadata:** edit the title and description in `index.html`.

## Add a project

Copy an object in `src/data/projects.json` and edit its fields:

- `id`: unique short identifier, such as `weather-app`.
- `title`, `category`, and `description`: the project name and summary shown on the card.
- `image`: image path, for example `/projects/weather-app.png`. Put the file in `public/projects/`. Leave it empty to show the built-in placeholder artwork.
- `imageAlt`: short description of the screenshot for accessibility.
- `role`: your contribution, such as `Frontend developer`.
- `technologies`: array of stack names, such as `["React", "CSS"]`.
- `liveUrl` and `sourceUrl`: optional links. The card arrow uses the live URL first, then the source URL.
- `previewStyle` and `theme`: placeholder artwork options used only when `image` is empty. Use `"browser"` or `"note"` for `previewStyle`, and `"lime"` or `"lavender"` for `theme`.
