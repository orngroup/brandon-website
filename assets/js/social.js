/* Social page: a mixed grid of our latest Instagram and Facebook posts.
   Posts come from the siteSocial function (pictures, captions, links and dates only). */
(function () {
  var grid = document.getElementById("soc-grid");
  if (!grid) return;
  var FEED = grid.getAttribute("data-feed");
  var more = document.getElementById("soc-more");
  var PAGE = 16, shown = PAGE, filter = "all", data = null;
  var LOGO = "../assets/brand/logo-gold.svg";
  var ICON = {
    instagram: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor"/><path d="M15.2 21.9v-7.4h2.4l.4-2.9h-2.8V9.8c0-.8.3-1.4 1.4-1.4H18V5.8c-.3 0-1.2-.1-2.2-.1-2.2 0-3.6 1.3-3.6 3.7v2.2H9.8v2.9h2.4v7.4h3z" fill="#fff"/></svg>'
  };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ago(t) {
    var d = (Date.now() - new Date(t).getTime()) / 1000;
    if (!isFinite(d)) return "";
    if (d < 3600) { var m = Math.max(1, Math.round(d / 60)); return m + (m === 1 ? " minute ago" : " minutes ago"); }
    if (d < 86400) { var h = Math.round(d / 3600); return h + (h === 1 ? " hour ago" : " hours ago"); }
    if (d < 86400 * 7) { var n = Math.round(d / 86400); return n + (n === 1 ? " day ago" : " days ago"); }
    return new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }
  function card(p) {
    var acc = (data.accounts && data.accounts[p.platform]) || {};
    var name = p.platform === "instagram" ? "@" + (acc.name || "brandonhallhotelandspa") : (acc.name || "Brandon Hall Hotel and Spa");
    var label = (p.platform === "instagram" ? "Instagram" : "Facebook") + " post";
    var cap = (p.caption || "").replace(/\n\s*\n+/g, "\n").trim();
    return '<a class="soc-card soc-card--' + p.platform + '" href="' + esc(p.url) + '" target="_blank" rel="noopener">' +
      (p.image ? '<span class="soc-img' + (p.video ? " soc-img--video" : "") + '"><img src="' + esc(p.image) + '" alt="' + esc(cap ? cap.slice(0, 120) : label) + '" loading="lazy" onerror="this.parentNode.remove()"></span>' : "") +
      (cap ? '<span class="soc-cap">' + esc(cap) + "</span>" : "") +
      '<span class="soc-foot"><img class="soc-av" src="' + esc(acc.picture || LOGO) + '" alt="" loading="lazy" onerror="this.src=\'' + LOGO + '\'">' +
      '<span class="soc-who"><strong>' + esc(name) + "</strong><span>" + esc(ago(p.time)) + "</span></span>" +
      '<span class="soc-pf" title="' + (p.also ? "On Instagram and Facebook" : label) + '">' + ICON[p.platform] + (p.also ? ICON[p.also.platform] : "") + '<span class="visually-hidden">' + label + ", opens in a new tab</span></span></span></a>";
  }
  /* The same post is usually shared to Facebook and Instagram. Show it once, with both icons:
     matched on the first 60 letters of the caption, posted within 12 hours of each other. */
  function key(c) { return String(c || "").toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 60); }
  function merge(list) {
    var out = [];
    (list || []).forEach(function (p) {
      var k = key(p.caption), t = new Date(p.time).getTime();
      var twin = k.length >= 20 && out.filter(function (q) {
        return q.platform !== p.platform && !q.also && key(q.caption) === k && Math.abs(new Date(q.time).getTime() - t) < 12 * 3600 * 1000;
      })[0];
      if (twin) { twin.also = { platform: p.platform, url: p.url }; if (!twin.image && p.image) twin.image = p.image; }
      else out.push(p);
    });
    return out;
  }
  function draw() {
    var list = (data.posts || []).filter(function (p) { return filter === "all" || p.platform === filter || (p.also && p.also.platform === filter); });
    if (!list.length) { grid.innerHTML = '<p class="soc-empty">No posts to show yet.</p>'; more.hidden = true; return; }
    grid.innerHTML = list.slice(0, shown).map(card).join("");
    more.hidden = list.length <= shown;
  }
  function fallback() {
    grid.innerHTML = '<div class="soc-fallback"><h2>See our latest posts</h2><p>Our feed can’t be shown just now. You can see all our news, offers and photos on our pages.</p>' +
      '<div class="btn-row"><a class="btn btn--book" href="https://www.instagram.com/brandonhallhotelandspa/" target="_blank" rel="noopener">Instagram</a><a class="btn btn--line" href="https://www.facebook.com/brandonhallhotelandspa" target="_blank" rel="noopener">Facebook</a></div></div>';
    more.hidden = true;
    document.querySelector(".soc-filter").hidden = true;
  }
  document.querySelectorAll(".soc-filter button").forEach(function (b) {
    b.addEventListener("click", function () {
      filter = b.getAttribute("data-f"); shown = PAGE;
      document.querySelectorAll(".soc-filter button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      if (data) draw();
    });
  });
  more.addEventListener("click", function () { shown += PAGE; draw(); });
  var ctl = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
  fetch(FEED, ctl ? { signal: ctl.signal } : {}).then(function (r) { return r.json(); }).then(function (j) {
    clearTimeout(timer);
    if (!j || !j.ok || !(j.posts || []).length) return fallback();
    j.posts = merge(j.posts); data = j; draw();
  }).catch(function () { clearTimeout(timer); fallback(); });
})();
