<h1 align="center">Orlo Kitchens</h1>

<p align="center">Orbit a kitchen as its walls lower to reveal the island. Compare 36 combinations of size, layout and finish.</p>

<p align="center"><a href="https://djordje3002.github.io/AlderKitchens/"><strong>Visit the studio ↗</strong></a> &nbsp; · &nbsp; Three.js · WebGL 2 · Product configuration</p>

[![Orlo kitchen planner with the interactive island model](https://github.com/user-attachments/assets/9eb0e155-50e6-4495-9765-cb623b47b776)](https://djordje3002.github.io/AlderKitchens/#planner)

[Open the 3D planner](https://djordje3002.github.io/AlderKitchens/#planner) · [Model code](kitchen.js) · [Run locally](#run-locally)

## Compare two layouts from one angle

Choose **Storage** and orbit toward the pantry. Switch to **Prep space** without moving the camera. The island changes shape while the viewpoint stays fixed. Export the design to keep a snapshot with the room details.

The studio loads its 3D bundle near the planner or on demand. When WebGL 2 is unavailable, the questionnaire still works with a photo preview. Projects, designers, reviews and prices are fictional.

## Walk through the site

### 01 — Courtyard House

![Orlo Kitchens homepage](https://github.com/user-attachments/assets/240047f3-467d-4d51-b8d2-f0ab36264e11)

Two angled panels part along the edges of the Orlo mark. Use the arrow buttons or swipe through four full-screen photographs, then select a project title to open its story. The footer replays the intro.

Start a brief from the opening bar. Choose any combination of project type, cabinet finish and budget. The planner carries these choices forward and skips those questions. You can also leave the fields empty and begin with **Plan in 3D**.

### 02 — From sketch to kitchen

A pair of overlapping prints shows the design and the finished room. Switch between **Design & build**, **Cabinetry** and **Pantries** to see different finishes and open the scope of each service.

| Concept sketch | Finished room |
| --- | --- |
| ![Watercolour kitchen concept](sketch.webp) | ![Claremont kitchen with oak joinery and woven stools](perth.webp) |

### 03 — Explore the details

Swipe through projects or use the arrows and dots. Select the centre image to read the design story, then start a brief for that type of work. The illustrated Perth map offers another way into the same projects through Claremont, Cottesloe and Kalamunda.

| Cottesloe · Coffee cupboard | Kalamunda · Walk-in pantry |
| --- | --- |
| ![Sage cabinet with a recessed oak coffee station](coffee.webp) | ![Sunlit shelves and worktops beside a garden window](pantry.webp) |
| Pocket doors keep the espresso setup close at hand. | Open shelves and a second work surface make space for baking. |

### 04 — One kitchen, three ways

The miniature room is built in JavaScript from Three.js meshes. Drag across it to orbit the camera. The near walls lower as the room turns, keeping the island in sight. Select the centre rotation label to return to the starting angle.

| Layout | What changes |
| --- | --- |
| Seating | Three stools tuck under a projecting breakfast counter. |
| Prep space | The stools give way to deep drawers, a wider worktop and a cutting board. |
| Storage | Open island shelves and a tall pantry appear. |

**Start my own plan** moves the same scene into the questionnaire. Choose a room size, priority and finish to update the model. Choose natural oak, soft sage, dark walnut or forest green. Three sizes, three layouts and four finishes give 36 visual combinations. Add a budget, timing and decision maker. Contact details are optional.

Click any answer in the final summary to edit it. Rotate the model and choose **Download design brief** for a self-contained HTML document with a snapshot of the current view. Open the document in a browser to print it or save a PDF.

![Close detail of the curved stone benchtop and timber island](stone.webp)

## Run locally

Download the repository ZIP, extract it and open `index.html` in a modern browser. Keep the files together. There is no build step, database, account or API key.

For a local HTTP preview with Python 3, run the following commands.

```sh
git clone https://github.com/Djordje3002/AlderKitchens.git
cd AlderKitchens
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [localhost on port 8080](http://127.0.0.1:8080). Any static host can serve the root directory.

## How it works

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Semantic sections, navigation, inline icons and native dialogs |
| [style.css](style.css) | Responsive layout, transitions, focus styles and reduced-motion rules |
| [site.js](site.js) | Intro choreography, scroll reveals, gallery, local project data and brief export |
| [kitchen.js](kitchen.js) | Procedural geometry, camera control, cutaway walls, light and shadows |
| [three.min.js](three.min.js) | Local browser bundle of Three.js r188, loaded near the planner or on demand |
| [orlo.svg](orlo.svg) and [grain.svg](grain.svg) | Folded mark and linework |
| [ARTWORK.md](ARTWORK.md) | Generation prompts for the seven WebP images |

The renderer pauses when the model is offscreen or stationary. Pixel density is capped at 2×. Browsers without WebGL 2 show a photo preview and retain the questionnaire. Manrope is bundled locally. Instrument Serif and Caveat load from Google Fonts when available, with system fallbacks.

## Keyboard and motion

- Press **Tab** to move through links and controls. **Escape** skips the intro or closes a dialog.
- Use **←** and **→** with the project gallery or kitchen preview focused.
- Enable **Reduce Motion** in your device settings to skip the intro and use immediate layout changes.

## Adapting the demo

1. Replace the sample phone link, project descriptions, review content, service area illustrations and generated imagery with approved business material. The map is schematic.
2. Edit `services`, `projects`, `faqs` and `questions` in [site.js](site.js). Keep the answer indices aligned with the sizes, layouts and finishes in [kitchen.js](kitchen.js).
3. Adjust the colour tokens in [style.css](style.css) and replace the SVG mark to adapt the brand.
4. Test desktop, touch, keyboard, reduced-motion and WebGL fallback paths after changing the experience.

**Privacy and bookings** — The form creates an HTML document in the browser. No enquiry is transmitted or stored on a server. The download includes the contact information entered. A real booking service needs a configured endpoint, server-side validation, a privacy notice and a verified delivery flow.

## Credits

The quick-start selectors and portable design brief adapt ideas from [Vela3D](https://github.com/Djordje3002/Vela3D). The sketch presentation was inspired by the kitchen studio reference from Arcline Solutions. Manrope is distributed under the [SIL Open Font License](Manrope-LICENSE.txt). Three.js is distributed under the [MIT licence](THREE-LICENSE.txt). The reference recording and its audio are excluded from this repository.

[Visit the studio ↗](https://djordje3002.github.io/AlderKitchens/) · [More interactive projects](https://github.com/Djordje3002#03--creative-development--3d)
