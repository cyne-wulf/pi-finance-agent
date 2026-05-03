const filterButtons = document.querySelectorAll("[data-filter]");
const sourceCards = document.querySelectorAll(".source-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    sourceCards.forEach((card) => {
      const visible = filter === "all" || card.dataset.type === filter;
      card.hidden = !visible;
    });
  });
});

document.querySelectorAll(".toggle-card").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".source-card");
    const expanded = card.classList.toggle("is-expanded");
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Hide" : "Details";
  });
});

document.querySelectorAll("[data-tabs]").forEach((tabs) => {
  const buttons = tabs.querySelectorAll("[role='tab']");
  const panels = tabs.querySelectorAll("[data-panel]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.tab;

      buttons.forEach((item) => {
        item.setAttribute("aria-selected", String(item === button));
      });
      panels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.panel === target);
      });
    });
  });
});
