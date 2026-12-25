const works = window.works;
const grid = document.querySelector("#work-grid");
const search = document.querySelector("#work-search");
const count = document.querySelector("#work-count");
const emptyState = document.querySelector("#empty-state");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const requestedFilter = new URLSearchParams(window.location.search).get("type");
let activeFilter = ["poetry", "novella"].includes(requestedFilter) ? requestedFilter : "all";

filterButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.dataset.filter === activeFilter));
});

function renderWorks(query = "") {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matches = works.filter((work) => {
    const matchesTitle = work.title.toLocaleLowerCase().includes(normalizedQuery);
    const matchesFilter = activeFilter === "all" || work.type === activeFilter;
    return matchesTitle && matchesFilter;
  });

  grid.replaceChildren(...matches.map((work) => {
    const card = document.createElement("article");
    card.className = `work-card${work.type === "novella" ? " work-card-featured" : ""}`;

    const cardTop = document.createElement("div");
    cardTop.className = "work-card-top";

    const mark = document.createElement("span");
    mark.className = "card-number";
    mark.textContent = work.mark;
    mark.setAttribute("aria-hidden", "true");

    const type = document.createElement("span");
    type.className = `work-type work-type-${work.type}`;
    type.textContent = work.type === "novella" ? "Novella" : "Poetry";
    cardTop.append(mark, type);

    const title = document.createElement("h3");
    title.textContent = work.title;

    const readLink = document.createElement("a");
    readLink.className = "read-link";
    readLink.href = `work.html?work=${encodeURIComponent(work.slug)}`;
    readLink.setAttribute("aria-label", `Read ${work.title}`);

    const action = document.createElement("span");
    action.textContent = "Read in Quiet Pages";

    const arrow = document.createElement("span");
    arrow.className = "card-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    readLink.append(action, arrow);

    card.append(cardTop, title, readLink);
    return card;
  }));

  count.textContent = `${matches.length} ${matches.length === 1 ? "work" : "works"}`;
  emptyState.hidden = matches.length > 0;
}

search.addEventListener("input", () => renderWorks(search.value));

search.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    search.value = "";
    renderWorks();
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      filterButton.setAttribute("aria-pressed", String(filterButton === button));
    });
    renderWorks(search.value);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
});

renderWorks();
