/* Busca por texto, filtro por categoria e menu acessível. */
document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.querySelector("#search-form");
  const searchInput = document.querySelector("#search-input");
  const searchStatus = document.querySelector("#search-status");
  const categoryLinks = document.querySelectorAll("#secondary [data-category]");
  const menuToggle = document.querySelector("#menu-toggle");
  const categoryNav = document.querySelector("#secondary");
  const contentItems = [...document.querySelectorAll("main figure, main article")];
  let activeCategory = "";

  // Retorna apenas os cards que correspondem à busca e à categoria selecionada.
  function applyFilters() {
    const term = searchInput.value.trim().toLocaleLowerCase("pt-BR");
    let visibleCount = 0;

    contentItems.forEach((item) => {
      const text = item.textContent.toLocaleLowerCase("pt-BR");
      const matchesText = !term || text.includes(term);
      const tag = item.querySelector(".content-tag")?.textContent.trim().toLocaleLowerCase("pt-BR") || "";
      const matchesCategory = !activeCategory || tag === activeCategory.toLocaleLowerCase("pt-BR");
      const visible = matchesText && matchesCategory;
      item.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    const hasFilter = Boolean(term || activeCategory);
    searchStatus.textContent = hasFilter
      ? visibleCount ? `${visibleCount} conteúdo(s) encontrado(s).` : "Nenhum conteúdo encontrado. Tente outros termos ou categorias."
      : "";
  }

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
  });
  searchInput.addEventListener("input", applyFilters);

  categoryLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const selected = link.dataset.category;
      activeCategory = activeCategory === selected ? "" : selected;
      categoryLinks.forEach((item) => {
        const isActive = item.dataset.category === activeCategory;
        item.setAttribute("aria-current", isActive ? "true" : "false");
      });
      applyFilters();
    });
  });

  // Em telas pequenas, o botão revela ou recolhe as categorias.
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    categoryNav.classList.toggle("is-open", !isOpen);
  });
});