# Tree Navigation UI Upgrade

A responsive, interactive recreation of the supplied video showing Basic Tree Nav UI and Premium Tree Nav UI.

## Visible structure represented
- Product Updates (18): Docs 3.0 (locked), Product Strategy
- Sales Pipeline (16): Week Kickoff (locked, 11), Untitled Folder (2): Product Demo, Acme AI Training (1)
- Customer Support Docs (9): Critical Issues (0), Customer Feedback (2)
- Premium header: Morgan Regior / Workspace
- Add new action and Browse all action

## Interactions
- Expand and collapse folders.
- Select file items.
- Locked items show a restricted notice.
- Add new folders using the Add new button.
- Browse all expands all folders in the premium tree.
- Keyboard activation works with Enter and Space.

## Run locally
Open `index.html` directly, or run:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
tree-navigation-ui-upgrade/
├── index.html
├── css/styles.css
├── js/app.js
└── README.md
```

## Source fidelity
The video shows the tree structure and the general HTML/CSS/JavaScript approach. Some code-panel text is too small to transcribe exactly. This project reproduces the visible tree content, hierarchy, visual styling and interactions in a clean runnable implementation; it is not claimed to be the exact original source code. The workspace switcher and overflow menu are visual demo actions, not connected to a real workspace service.
