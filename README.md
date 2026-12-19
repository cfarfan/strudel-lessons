# Strudel, in animated lessons

How to make music by typing, with [Strudel](https://strudel.cc/), the live coding instrument that runs in a browser
tab: the REPL, cycles, the mini-notation's brackets, layers and Euclidean rhythms, samples, notes, scales and chords,
synths, effects, signals, pattern functions, chance and conditions, how a pattern works under the hood, and playing
live. One animated lesson each: a diagram you step through, with the Strudel code under it and the current line lit,
closed by a short quiz. Most lessons follow one example: Mara builds a track, line by line, for a live set.

Live at https://cfarfan.github.io/strudel-lessons/, listed on the hub at https://cfarfan.github.io/. The
engine is the one behind [fde-roadmap-lessons](https://github.com/cfarfan/fde-roadmap-lessons),
[blind75-lessons](https://github.com/cfarfan/blind75-lessons),
[system-design-lessons](https://github.com/cfarfan/system-design-lessons),
[cryptography-lessons](https://github.com/cfarfan/cryptography-lessons),
[networking-lessons](https://github.com/cfarfan/networking-lessons),
[llm-lessons](https://github.com/cfarfan/llm-lessons) and
[metaheuristics-lessons](https://github.com/cfarfan/metaheuristics-lessons).

| Course | Folder | Based on |
|---|---|---|
| Strudel | `courses/strudel/` | original, 14 steps in the broad order of the Strudel workshop; reading lists link to the [Strudel documentation](https://strudel.cc/workshop/getting-started/) |

## Run it

Open `index.html` in a browser. There is no build step and no server, and it works offline
(only the "Go deeper" and reading-list links go online). `index.html?course=<id>` opens a given course;
without it the first course in `courses/index.js` opens.

```sh
xdg-open index.html            # or: python3 -m http.server and visit http://localhost:8000
```

- **Home:** the course home: its steps and your progress; the "All courses" link goes to the hub.
- **Sidebar:** the course's steps; the current step expands to its lessons. `/` searches.
- **Lesson:** `←` / `→` or Back / Next; the ↻ button replays the animation; the bars jump to a step.
- **Step pages:** the full reading list for that step, with checkboxes to track what you've read.
- **Themes:** `Alt+T` cycles light, dark, citrus, bubblegum, synthwave, volt and 8-bit (`Alt+Shift+T` goes back).
- **Progress** is saved in the browser's localStorage, per course. Theme and language are shared by all courses.

## Layout

```
index.html, app.js, styles.css   the engine (vanilla JS, SVG diagrams, hash routing)
layout.js                        node text layout, shared by the app and the validator
themes.css                       color themes
assets/pixel-font.css            "Field Pixel", the 8-bit theme's font, embedded (built by scripts/make_pixel_font.py)
icons.js                         the icon set and the rules that pick an icon for each node
i18n/core.js                     picks the course and language, loads the course, overlays translations
i18n/ui.js                       interface strings shared by every course
courses/index.js                 the site name and the list of courses
courses/<id>/course.js           course settings: number of lesson files, translations, landing picture, step icons
courses/<id>/ui.js               the course's own text: tab title, sidebar subtitle, landing copy
courses/<id>/roadmap.js          steps, phases, intros and reading lists
courses/<id>/lessons/stepNN.js   lessons for step NN (schema in CONTENT.md)
courses/<id>/i18n/<lang>/        translated roadmap and lessons
scripts/validate.js              check lesson files (references, bounds, overlaps, quiz answers), every course
scripts/i18n.js                  print English source for translators; check translations
scripts/shot.sh                  headless-Chrome screenshot of any route, prints console errors
scripts/shots.mjs                many screenshots (every step of given lessons) with one headless Chrome
```

## Adding or editing lessons

See [CONTENT.md](CONTENT.md) for the lesson schema, the style guide and how to add a course, then:

```sh
node scripts/validate.js                       # every course; or: node scripts/validate.js strudel
node scripts/shots.mjs /tmp/shots play-change-stop --course=strudel   # every step of a lesson, one browser
```

## Credits

Step titles, intros, lessons and diagrams in `courses/strudel/` are original. The reading lists link to the
[Strudel documentation](https://strudel.cc/workshop/getting-started/); nothing from it is copied or adapted. The short
code lines in the lessons are written for this course and run in the [Strudel REPL](https://strudel.cc/).
[Strudel](https://codeberg.org/uzu/strudel) is free software by the Strudel contributors, licensed AGPL-3.0, and a
port of [Tidal Cycles](https://tidalcycles.org/) by Alex McLean and contributors. This site contains no Strudel code
and is not affiliated with or endorsed by the Strudel project. See [NOTICE](NOTICE).
