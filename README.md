# Akshat Rathod — Issue 01: Starting from zero

One-page risograph-printed student zine portfolio in plain HTML, CSS, and JavaScript. No build step and no frameworks.

## Spreads
1. **Cover (`#cover`)** — Variable-width `AKSHAT RATHOD` headline following cursor/finger, pink/blue registration snap on load, and draggable yellow/pink Resume sticker.
2. **Entries Log (`#entries`)** — Dated entries loaded dynamically from `entries.js`, starting with Entry `001: "Building this site"`.
3. **Learning Now (`#learning`)** — Cobalt blue slab listing languages (`HTML`, `CSS`, `JavaScript`, `Java`, `Python`) without fake bars, plus coursework/reading slots marked `TODO`.
4. **Back Cover (`#contact`)** — Resume PDF panel, direct links (Email, LinkedIn, GitHub, Campus), and colophon.

## Palette & Fonts
- Blue `#0047BB`, Fluorescent Pink `#FF48B0`, Yellow `#FFE800`, Paper `#F2F2EE` (flat `multiply` overprint, zero gradients, zero shadows).
- Google Fonts: `Anybody` (variable `wdth` + `wght`) and `Atkinson Hyperlegible`.

## Add a new entry
Open `entries.js` and add a new object at the **top** of `window.NOTEBOOK_ENTRIES`:

```js
{
  id: "002",
  date: "2027-01-10",
  tag: "PROJECT",
  title: "Short title",
  summary: "One or two honest sentences about what you built or learned.",
  links: [
    { label: "Source", url: "https://github.com/akshatrathod167/your-repo" }
  ]
}
```

## Remaining TODOs
1. Drop your real PDF at `assets/resume.pdf` and update the `UPDATED` / `SIZE` values in `#contact` inside `index.html`.
2. Add the GitHub repo URL to Entry `001` in `entries.js` once pushed.
3. Optional: fill in current coursework subjects and reading notes in `#learning`.
