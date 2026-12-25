# Quiet Pages

A responsive literature collection for poems and prose. Browse, search, or filter by type, then read each work in a full-window Quiet Pages reading room.

## Run locally

Open `index.html` in a modern browser. No build step or external dependencies are required.

The original PDF files are kept in the `works/` folder and displayed inline in the browser's PDF viewer.

## Add a literary work

1. Add the work's PDF to the `works/` folder using a lowercase, hyphen-separated filename (for example, `a-new-work.pdf`).
2. Add an entry to the list in `works.js` with its display title, a unique URL slug, PDF path, type (`poetry` or `novella`), and next number:

   ```js
   { title: "A New Work", slug: "a-new-work", file: "works/a-new-work.pdf", type: "poetry", mark: "11" }
   ```

3. Save and publish the site. The library automatically gets a searchable, filterable card and its own page at `work.html?work=a-new-work`.

The footer shows the current year automatically.
