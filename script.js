const data = window.ALI_DESIGN_DATA;
const featuredGrid = document.querySelector("[data-featured-grid]");
const filters = document.querySelector("[data-filters]");
const list = document.querySelector("[data-project-list]");
const summary = document.querySelector("[data-archive-summary]");
const searchInput = document.querySelector("[data-search]");

const state = {
  category: "الكل",
  query: "",
};

function icon(name) {
  const paths = {
    external: '<path d="M7 17 17 7M9 7h8v8" />',
    repo: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.8a3.3 3.3 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.6A5.2 5.2 0 0 0 20 5.4 4.8 4.8 0 0 0 19.9 2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C7.9 1.7 6.9 2 6.9 2a4.8 4.8 0 0 0-.1 3.4A5.2 5.2 0 0 0 5.4 9c0 5.1 3.1 6.3 6.1 6.6a3 3 0 0 0-.8 1.9V22" />',
  };
  return `<svg aria-hidden="true" viewBox="0 0 24 24">${paths[name]}</svg>`;
}

function updateStats() {
  document.querySelectorAll("[data-stat]").forEach((node) => {
    const key = node.getAttribute("data-stat");
    if (data.stats[key]) node.textContent = `+${data.stats[key]}`;
  });
}

function renderFeatured() {
  featuredGrid.innerHTML = data.featured
    .map(
      (project) => `
      <article class="featured-card">
        <img src="${project.image}" alt="لقطة مشروع ${project.title}" loading="lazy" width="1080" height="825" />
        <div class="featured-card-body">
          <small>${project.tag}</small>
          <h3>${project.ar}</h3>
          <p>${project.blurb}</p>
          <div class="card-links">
            <a href="${project.preview}" target="_blank" rel="noopener">
              فتح الموقع
              ${icon("external")}
            </a>
            <a href="${project.repo}" target="_blank" rel="noopener">
              GitHub
              ${icon("repo")}
            </a>
          </div>
        </div>
      </article>
    `,
    )
    .join("");
}

function categories() {
  const names = [...new Set(data.all.map((project) => project.category))].sort((a, b) =>
    a.localeCompare(b, "ar"),
  );
  return ["الكل", ...names];
}

function renderFilters() {
  filters.innerHTML = categories()
    .map(
      (category) => `
      <button type="button" data-filter="${category}" aria-pressed="${category === state.category}">
        ${category}
      </button>
    `,
    )
    .join("");
}

function matches(project) {
  const query = state.query.trim().toLowerCase();
  const inCategory = state.category === "الكل" || project.category === state.category;
  const inQuery =
    !query ||
    project.title.toLowerCase().includes(query) ||
    project.slug.toLowerCase().includes(query) ||
    project.category.toLowerCase().includes(query);
  return inCategory && inQuery;
}

function renderArchive() {
  const visible = data.all.filter(matches);
  summary.textContent = `يعرض ${visible.length} من ${data.all.length} مشروع عام.`;
  list.innerHTML = visible
    .map(
      (project) => `
      <article class="project-item">
        <div>
          <header>
            <div>
              <h3>${project.title}</h3>
              <p>${project.slug}</p>
            </div>
            <span class="badge">${project.category}</span>
          </header>
        </div>
        <div class="project-actions">
          <a href="${project.preview}" target="_blank" rel="noopener">
            المعاينة
            ${icon("external")}
          </a>
          <a href="${project.repo}" target="_blank" rel="noopener">
            GitHub
            ${icon("repo")}
          </a>
        </div>
      </article>
    `,
    )
    .join("");
}

function bindInteractions() {
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.category = button.getAttribute("data-filter");
    renderFilters();
    renderArchive();
  });

  searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderArchive();
  });

  const header = document.querySelector("[data-header]");
  const setHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  };
  setHeader();
  window.addEventListener("scroll", setHeader, { passive: true });
}

updateStats();
renderFeatured();
renderFilters();
renderArchive();
bindInteractions();
