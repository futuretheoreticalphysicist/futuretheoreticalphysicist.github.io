# Moss & Making — SITE 1101 Portfolio

A static, multi-page personal portfolio built with HTML5, CSS3, and vanilla JavaScript. A full-screen canvas forest sits behind the pages, with gently swaying trees, drifting fireflies, and a mushroom-covered forest floor. The Home entrance and Mushroom Forest page each include a mushroom-collecting game. No package installation or build step is required.

## Project structure

```text
.
├── index.html              # Home page
├── about.html              # About page
├── projects.html           # Selected projects
├── forest.html             # Interactive Mushroom Forest
├── css/
│   └── style.css           # Shared site styles and responsive layouts
├── js/
│   ├── main.js             # Shared navigation and animated canvas forest
│   └── forest.js           # Mushroom Forest game
└── assets/
    ├── profile.jpg         # Home page profile photo (add your own)
    └── images/
        ├── forest.svg      # Local forest illustration
        └── mushroom.svg    # Site mark and favicon
```

## Features

- Shared navigation and footer across all four pages, with a GitHub repository link.
- Responsive layouts, readable dark-mode colors, keyboard skip link, focus styles, and reduced-motion support.
- Baby-pink vintage lace styling for navigation, buttons, and interactive controls, with stitched edges and pressable 3D shadows.
- Full-viewport canvas forest with pointer-responsive depth, swaying trees, glowing fireflies, and red and orange mushrooms.
- Hand-inked woodland-cartoon details, irregular pine silhouettes, warm canopy light, and glowing spores.
- Home-page entrance with a large foreground mushroom house and an orange-haired character; a knocking hand cues its left-hinged door swing before the site content is revealed.
- Tap floor mushrooms to send her running to collect them. Red and orange mushrooms score +1, rare gold scores +5, and silly purple mushrooms score -1, with a lace basket counter and a celebration every ten picks.
- About-page mushroom-house resume card with expandable quests and collectible badges.
- Project cards for Project 1, Hour of Code, and Robotics.
- Project screenshots and local MP4 videos open in an on-page playback modal with playback controls.
- Interactive 30-second Mushroom Forest game; click or tap mushrooms to collect spores.
- Relative local asset links and no publishing of a personal email address.
- No framework, external JavaScript, or build process. Google Fonts are an optional external font enhancement; system serif/sans-serif fallbacks are included.

## Personalize the portfolio

Replace each `[INSERT YOUR TEXT HERE]` prompt in the Home, About, and Projects pages with your own text. Add your portrait as `assets/profile.jpg`; until then, the Home page displays a styled photo placeholder. The project cards already have the requested project titles; add your own descriptions and details in their placeholders. If you change page filenames or move files, update the corresponding relative links and the navigation on each page.

Add the project media files at `assets/project1.png` and `assets/project1.mp4`, with matching `project2` and `project3` filenames. Screenshots fall back to the existing decorative artwork until image files are added; the video modal reports a missing local video file.

The shared forest canvas is created by `js/main.js`, so it appears on every page that loads the shared script. Move the pointer to gently shift the forest's depth; on touch devices, dragging also moves it. The animation respects the operating system's reduced-motion preference.

On the Home page, knock on the mushroom house door to start the character's approach and reveal the site. The door is keyboard accessible; when JavaScript is unavailable, the page content remains visible.

On the About page, expand each resume quest to collect its badge. The progress meter tracks unique quests opened during the current visit.

## Preview locally

Open `index.html` in a browser. For a local web-server preview, run `python -m http.server 8000` from this folder, then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Add these files to the root of your GitHub Pages repository: [futuretheoreticalphysicist.github.io](https://github.com/futuretheoreticalphysicist/futuretheoreticalphysicist.github.io).
2. Push the files to the repository’s publishing branch (commonly `main`).
3. In the repository, open **Settings → Pages**. Select **Deploy from a branch**, choose the publishing branch and `/ (root)`, then save.
4. Wait for the Pages deployment to complete. The site should be available at `https://futuretheoreticalphysicist.github.io/`.

All pages are static and linked with relative paths, so the site works from the repository root without a framework-specific base path.
