const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.getElementById(navToggle.getAttribute("aria-controls"));

function setMenuExpanded(expanded) {
  navToggle.setAttribute("aria-expanded", String(expanded));
}

navToggle.addEventListener("click", () => {
  setMenuExpanded(navToggle.getAttribute("aria-expanded") === "false");
});

navToggle.parentElement.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || navToggle.getAttribute("aria-expanded") !== "true" || !navToggle.getClientRects().length) return;
  event.preventDefault();
  setMenuExpanded(false);
  navToggle.focus();
});

mainNav.addEventListener("click", (event) => {
  if (!event.target.closest("a") || !navToggle.getClientRects().length) return;
  if (mainNav.contains(document.activeElement)) navToggle.focus({ preventScroll: true });
  setMenuExpanded(false);
});

navToggle.hidden = false;
