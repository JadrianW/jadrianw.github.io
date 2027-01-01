/* Dropdown menus (Teaching, More). Open on hover (mouse), tap or Enter (touch and keyboard).
   Close on Escape, on a click elsewhere, and when focus leaves the menu.
   Without JavaScript the menus still open and close with a click. */
(function () {
  function init() {
    var menus = Array.prototype.slice.call(document.querySelectorAll("details.menu"));
    if (!menus.length) return;
    var canHover = window.matchMedia("(hover: hover)");

    menus.forEach(function (menu) {
      var summary = menu.querySelector("summary");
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
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      menus.forEach(function (menu) {
        if (menu.open) {
          menu.open = false;
          menu.querySelector("summary").focus();
        }
      });
    });
    document.addEventListener("click", function (e) {
      menus.forEach(function (menu) {
        if (menu.open && !menu.contains(e.target)) menu.open = false;
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
