/* Teaching dropdown. Opens on hover (mouse), tap or Enter (touch and keyboard).
   Closes on Escape, on a click elsewhere, and when focus leaves the menu.
   Without JavaScript the menu still opens and closes with a click. */
(function () {
  function init() {
    var menu = document.querySelector("details.menu");
    if (!menu) return;
    var summary = menu.querySelector("summary");
    var canHover = window.matchMedia("(hover: hover)");

    menu.addEventListener("mouseenter", function () {
      if (canHover.matches) menu.open = true;
    });
    menu.addEventListener("mouseleave", function () {
      if (canHover.matches) menu.open = false;
    });
    summary.addEventListener("click", function (e) {
      if (canHover.matches && e.detail > 0) {
        e.preventDefault();
        menu.open = true;
      }
    });
    menu.addEventListener("focusout", function (e) {
      if (menu.open && e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        summary.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
