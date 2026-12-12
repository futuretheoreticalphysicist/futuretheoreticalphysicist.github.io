# Moss & Making — SITE 1101 Portfolio

A static, multi-page portfolio for Chichak Aslanli, a first-year BSEEE student who loves music, drawing, and physics. The site uses HTML, CSS, and vanilla JavaScript; there is no build step or package installation.

## Pages

- **Home (`index.html`)** — Profile photo, short introduction, links to About and Projects, and a forest entrance with a clickable mushroom-house door.
- **About (`about.html`)** — Background, EEE studies, biology Olympiad experience, interests, and a short interactive quiz about Chichak.
- **Projects (`projects.html`)** — Project 1 (electronics), Project 2 (Hour of Code), and Project 3 (Robotics), each with a description and project photos. Video buttons open the supplied YouTube videos in an embedded privacy-enhanced player.
- **Mushroom Forest (`forest.html`)** — A 30-second mushroom-collecting game.

## Project structure

```text
.
├── index.html
├── about.html
├── projects.html
├── forest.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── forest.js
└── assets/
    └── images/
        ├── profile.jpg
        ├── chichak-drawings.jpeg
        ├── forest.svg
        ├── mushroom.svg
        ├── project1-breadboard.jpeg
        ├── project1-team.jpeg
        ├── project2-classroom.jpeg
        ├── project3-robot-path.jpeg
        ├── project3-robotics-team.jpeg
        ├── project_one.png       # older, currently unused image
        ├── project_3.png         # older, currently unused image
        └── project_3_.png        # older, currently unused image
```

`css/style.css` contains shared styling and responsive layouts. `js/main.js` handles the animated forest, Home entrance, quiz, audio feedback, and project video modal; `js/forest.js` handles the Mushroom Forest game.

## Personalize

The Home portrait and project photos are already included in `assets/images/`. Replace those files if you want to use different images, keeping the filenames or updating their references in the HTML. Edit the personal and project copy directly in the corresponding HTML pages. The videos are hosted on YouTube and need an internet connection to play.

## Run locally

Open `index.html` in a browser, or start a local server from the project root:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

Push the site files to the repository’s publishing branch and set GitHub Pages to deploy from that branch’s root folder. The site uses relative paths and is designed to work at the repository root:

<https://github.com/futuretheoreticalphysicist/futuretheoreticalphysicist.github.io>
