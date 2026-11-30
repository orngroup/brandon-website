/* Brandon Spa: tabs for the booking card and membership, plus a fallback
   if the ClubRight widgets cannot load. */
(function () {
  document.querySelectorAll('.spa-tabs[role="tablist"]').forEach(function (list) {
    if (list.dataset.bound) return; list.dataset.bound = "1";
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute("aria-selected", on ? "true" : "false"); x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
      if (focus) t.focus();
      // Charts and calendars drawn while hidden need a nudge to size themselves
      setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 60);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          select(tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length], true);
        }
      });
    });
  });
  // If a widget is still showing its loading message after 12 seconds, say so plainly.
  setTimeout(function () {
    document.querySelectorAll(".cr-wait").forEach(function (el) {
      el.textContent = "The live timetable isn't available right now. Please call reception on 024 7710 2555 to book.";
    });
  }, 12000);
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
