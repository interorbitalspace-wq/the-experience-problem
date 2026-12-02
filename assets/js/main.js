(function () {
  var bar = document.querySelector(".progress");
  var topButton = document.querySelector(".to-top");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function onScroll() {
    var root = document.documentElement;
    var max = root.scrollHeight - root.clientHeight;
    var progress = max > 0 ? (root.scrollTop / max) * 100 : 0;
    if (bar) bar.style.width = progress + "%";
    if (topButton) topButton.hidden = root.scrollTop < 500;
  }

  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setOpen(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  if (topButton) {
    topButton.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  var splash = document.querySelector(".arrival");
  if (splash) {
    document.body.classList.add("splash-on");
    window.setTimeout(function () {
      splash.classList.add("is-gone");
      splash.setAttribute("aria-hidden", "true");
      document.body.classList.remove("splash-on");
    }, 2000);
  }
})();
