// Single data file for all notebook entries.
// Add new entries at the top of this array (newest first).
//
// Entry shape:
//   id:      string  — sequential entry number, e.g. "001"
//   date:    string  — ISO date "YYYY-MM-DD"
//   tag:     string  — short uppercase label, e.g. "SITE", "PROJECT", "NOTE"
//   title:   string  — entry heading
//   summary: string  — concise, honest description of what you did
//   links:   array   — optional links: { label, url }
//                      or missing link: { label, url: null, todo: "TODO: ..." }

window.NOTEBOOK_ENTRIES = [
  {
    id: "003",
    date: "2026-12-30",
    tag: "SITE",
    title: "Building this site",
    summary:
      "Started a one-page portfolio structured as a risograph-printed student zine (Issue 01: Starting from zero) using plain HTML, CSS, and JavaScript. All dated entries live in entries.js so future coursework notes and projects can be appended without changing the page layout.",
    links: [
      {
        label: "Source",
        url: null,
        todo: "TODO: add GitHub repository URL for this portfolio once pushed."
      }
    ]
  },
  {
    id: "002",
    date: "2026-11-28",
    tag: "hackathon project",
    title: "The Ripple Effect",
    summary:
      "Identify who is affected by a business decision, discover direct and indirect consequences, and communicate relevant actions to the right people.",
    links: [
      {
        label: "Source",
        url: "https://the-ripple-effect-peach.vercel.app/"
      }
    ]
  },
  {
    id: "001",
    date: "2026-09-18",
    tag: "PROJECT",
    title: "FormSnap - File Size & Format Converter",
    summary:
      "Built FormSnap, a file utility project designed to make file management easier by allowing users to modify file sizes and convert files between different formats. The project focused on providing a simple and accessible way to handle common file conversion and size adjustment tasks.",
    links: [
      {
        label: "Source",
        url: "https://akshatrathod167.github.io/formsnap/"
      }
    ]
  }
];
