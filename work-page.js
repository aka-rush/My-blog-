const slug = new URLSearchParams(window.location.search).get("work");
const work = window.works.find((entry) => entry.slug === slug);
const title = document.querySelector("#work-title");
const kind = document.querySelector("#work-kind");
const frame = document.querySelector("#work-page-frame");
const canvas = document.querySelector("#reading-canvas");
const error = document.querySelector("#work-page-error");
const zoomLevel = document.querySelector("#zoom-level");
const zoomOut = document.querySelector("#zoom-out");
const zoomIn = document.querySelector("#zoom-in");
const zoomFit = document.querySelector("#zoom-fit");
const minZoom = 70;
const maxZoom = 160;
let zoom = 100;

function setZoom(nextZoom) {
  zoom = Math.min(maxZoom, Math.max(minZoom, nextZoom));
  canvas.style.setProperty("--reading-zoom", String(zoom / 100));
  zoomLevel.value = `${zoom}%`;
  zoomOut.disabled = zoom === minZoom;
  zoomIn.disabled = zoom === maxZoom;
}

zoomOut.addEventListener("click", () => setZoom(zoom - 10));
zoomIn.addEventListener("click", () => setZoom(zoom + 10));
zoomFit.addEventListener("click", () => setZoom(100));

if (work) {
  const label = work.type === "novella" ? "NOVELLA" : "POETRY";
  document.title = `${work.title} — Quiet Pages`;
  title.textContent = work.title;
  kind.textContent = label;
  frame.title = `Read ${work.title}`;
  frame.src = `${work.file}#toolbar=0&navpanes=0&view=FitH`;
  setZoom(zoom);
} else {
  document.title = "Work not found — Quiet Pages";
  title.textContent = "Work not found";
  kind.textContent = "QUIET PAGES";
  frame.hidden = true;
  canvas.classList.add("reading-canvas-error");
  error.hidden = false;
  zoomOut.disabled = true;
  zoomIn.disabled = true;
  zoomFit.disabled = true;
}
