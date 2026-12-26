(() => {
  "use strict";
  document.documentElement.classList.remove("no-js");
  const nav = document.querySelector("#navigation");
  const toggle = document.querySelector(".menu-toggle");
  if (nav && toggle) {
    const closeMenu = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    };
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 621px)").addEventListener("change", event => {
      if (event.matches) closeMenu();
    });
  }

  const filters = [...document.querySelectorAll(".filter")];
  const projects = [...document.querySelectorAll(".project-card")];
  const filterStatus = document.querySelector("#filter-status");
  const grid = document.querySelector("#project-grid");
  filters.forEach(button => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      filters.forEach(filter => {
        const active = filter === button;
        filter.classList.toggle("active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      projects.forEach(project => {
        project.hidden = category !== "all" && !project.dataset.category.split(" ").includes(category);
        if (!project.hidden) visible++;
      });
      if (grid) grid.classList.toggle("is-single", visible === 1);
      if (filterStatus) filterStatus.textContent = visible + (visible === 1 ? " project shown" : " projects shown");
    });
  });
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
