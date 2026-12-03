/* Brandon Spa v2: open an info tab from tiles, links (data-open) or the page address (#swim etc). */
(function () {
  function open(id, scroll) {
    var t = document.getElementById("tab-spa-" + id);
    if (!t) return false;
    t.click();
    if (scroll) {
      var box = document.getElementById("spa-info");
      if (box) window.scrollTo({ top: box.getBoundingClientRect().top + window.pageYOffset - 110, behavior: "smooth" });
    }
    return true;
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-open]");
    if (!a) return;
    if (open(a.getAttribute("data-open"), true)) { e.preventDefault(); history.replaceState(null, "", "#" + a.getAttribute("data-open")); }
  });
  document.querySelectorAll('.spa2-tabs [role="tab"]').forEach(function (t) {
    t.addEventListener("click", function () { history.replaceState(null, "", "#" + t.id.replace("tab-spa-", "")); });
  });
  var h = (location.hash || "").slice(1);
  if (h && h !== "book") open(h, true);
})();
