# Rafik Akaba — Assessment B Portfolio
**LZIFC005L Computer Science Ecosystems | Lancaster University**  
Student ID: `39981983`

---

## 📋 Project Overview

This is a solo interactive CV portfolio website built for **Assessment B** of LZIFC005L. It extends and builds upon the collaborative Assessment A (DuoFolio) project, demonstrating advanced individual web development skills including:

- **Dynamic content loading** via `fetch()` from `data.json` (no hardcoded CV content in HTML)
- **Immersive Three.js hero** with a mouse-reactive particle field and parallax camera movement
- **Scroll-triggered reveal animations** using the IntersectionObserver API
- **Typewriter text effect** carried forward from Assessment A
- **Animated gradient background** and dark/light mode toggle — consistent with Assessment A
- **Accordion CV sections** matching Assessment A's collapsible panel style
- **Fully responsive** mobile-first layout
- **Print/PDF export** of the CV page

---

## 📁 File Structure

```
assessment-b/
├── index.html              ← Homepage (hero, about, skills, projects, contact)
├── cv.html                 ← CV page (education, skills, projects, experience, interests)
├── style.css               ← Shared stylesheet — matches Assessment A palette
├── app.js                  ← All JavaScript logic (Three.js, fetch, render, animations)
├── data.json               ← All CV content — single source of truth
├── README.md               ← This file
└── count_new_comments.sh   ← Bash script for counting // new: annotations
____TeX main_final (1).tex
____TeX main_final (1).tex 
```

---

## 🚀 How to Run Locally

> **Important:** This project uses `fetch()` to load `data.json`, which requires a local server. Opening `index.html` directly via `file://` will cause a CORS error.

### Option 1 — VS Code Live Server (Recommended)

1. Install **VS Code** from [code.visualstudio.com](https://code.visualstudio.com)
2. Install the **Live Server** extension (by Ritwick Dey) from the Extensions panel
3. Clone or download this repository:
   ```bash
   git clone https://github.com/Rafik-111/Interactive-CV.git
   cd Interactive-CV
   ```
4. Open the project folder in VS Code
5. Right-click `index.html` → **"Open with Live Server"**
6. The site opens at `http://127.0.0.1:5500/`

### Option 2 — Python HTTP Server

```bash
cd path/to/assessment-b
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option 3 — Node.js (npx serve)

```bash
npx serve .
```
Then follow the URL shown in the terminal.

---

## 🌙 Features

| Feature | Description |
|---|---|
| Three.js Particle Hero | 3000 mouse-reactive particles with parallax camera |
| Typewriter Effect | Animated name reveal (CSS, from Assessment A) |
| Dark / Light Mode | Toggle button, preference saved in `localStorage` |
| Dynamic Rendering | All content fetched from `data.json` — zero hardcoded CV data |
| Scroll Reveal | Sections fade up as you scroll (IntersectionObserver) |
| Accordion CV | Click section headers to expand/collapse (Assessment A style) |
| Print CV | "Print / Download PDF" button on CV page |
| Responsive Design | Mobile-first, tested at 320px → 1440px |

---

## 🤖 AI Development Policy

This project was **fully co-developed with AI** in accordance with the LZIFC005L Assessment B brief. All AI collaboration is transparently documented:

- Every AI-assisted code block contains an inline `<!-- new: ... -->`, `/* new: ... */`, or `// new: ...` comment
- A full list of AI prompts used is documented in the reflection report (Section 3)
- The Bash script `count_new_comments.sh` counts all such annotations

### Prompt Log (Summary)

1. "Analyse my Assessment A zip and describe the colour scheme, CSS variables, nav structure, and animations used."
2. "Design a `data.json` schema to store name, title, about, skills array, education array, projects array, experience array, and interests."
3. "Generate `index.html` using the exact Assessment A nav and footer pattern, with a `<canvas>` element for Three.js and sections for about, skills, projects, and contact — all content slots empty (filled by JS)."
4. "Generate `cv.html` with accordion sections matching Assessment A's `.section-toggle` and `.cv-content` pattern — content injected by JS."
5. "Generate `style.css` matching Assessment A's CSS variables (`--primary`, `--light-blue`), animated gradient body, header/footer styles, dark mode, and add new styles for the hero canvas, profile card float animation, scroll reveal, project cards, and CV layout."
6. "Generate `app.js` that: fetches `data.json`, detects which page is loaded, renders all content dynamically, initialises a Three.js particle hero with mouse parallax, implements an IntersectionObserver scroll reveal, persists dark mode in localStorage, and wires up the accordion toggle."
7. "Add `// new: ...` inline comments to every new code block throughout all files explaining what each section does and why it was added."
8. "Write a `README.md` with project overview, file structure, three setup methods (Live Server, Python, Node), features table, and AI policy section."
9. "Write a Bash script `count_new_comments.sh` that counts `new:` annotations in HTML, CSS, and JS files separately and as a total, prints a formatted report to the terminal, and saves it to `Rafik_bash_report.txt`."

---

## 🔧 Running the Bash Script

```bash
chmod +x count_new_comments.sh
./count_new_comments.sh
```

Output is printed to the terminal **and** saved to `Rafik_bash_report.txt`.

---

## 📚 Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [GSAP ScrollTrigger](https://greensock.com/scrolltrigger/)
- [MDN — Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN — IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [Assessment A Repository](https://github.com/Rafik-111/Interactive-CV)
- [Lancaster University LinkedIn Learning](https://www.linkedin.com/learning/)

---

*© 2025 Rafik Akaba — LZIFC005L Assessment B*
