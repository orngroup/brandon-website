/* Social page: size the Facebook Page plugin to its column (it needs a pixel width, 180 to 500). */
(function () {
  var box = document.getElementById("fb-feed");
  if (!box) return;
  var page = box.getAttribute("data-page");
  function draw() {
    var w = Math.max(180, Math.min(500, Math.floor(box.clientWidth)));
    if (box.dataset.w === String(w)) return;
    box.dataset.w = String(w);
    var h = 760;
    box.innerHTML = '<iframe title="Latest Facebook posts from Brandon Hall Hotel and Spa" loading="lazy" width="' + w + '" height="' + h + '" style="border:0;overflow:hidden" scrolling="no" allowfullscreen="true" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" src="https://www.facebook.com/plugins/page.php?href=' + encodeURIComponent(page) + '&tabs=timeline&width=' + w + '&height=' + h + '&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=false"></iframe>';
  }
  draw();
  var t;
  window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(draw, 300); });
})();
