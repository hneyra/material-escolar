// Loads the YouTube player (no-cookie domain) only after a click, and starts it at a chapter.
document.querySelectorAll(".watch").forEach(function (w) {
  var box = w.querySelector(".player[data-id]");
  if (!box) return;
  function play(t) {
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + box.dataset.id + "?autoplay=1&rel=0&start=" + t;
    f.title = box.dataset.title;
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    box.querySelector(".poster, iframe").replaceWith(f);
    f.focus();
  }
  w.addEventListener("click", function (e) {
    var a = e.target.closest(".poster, [data-t]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    play(a.dataset.t || 0);
    if (a.dataset.t) box.scrollIntoView({ block: "nearest" });
  });
});
