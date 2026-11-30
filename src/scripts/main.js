(function () {
  var root = document.documentElement;

  // Theme toggle
  var themeBtn = document.querySelector(".theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      localStorage.setItem("theme", next);
    });
  }

  // Mobile nav
  var navBtn = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (navBtn && nav) {
    navBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // Generic chip filters (blog tags, project categories).
  document.querySelectorAll(".filters").forEach(function (group) {
    var items = document.querySelectorAll(group.dataset.filterTarget);
    var attr = group.dataset.filterAttr;
    var param = group.dataset.filterParam;
    var chips = group.querySelectorAll(".chip");

    function apply(value) {
      chips.forEach(function (c) { c.classList.toggle("is-active", c.dataset.value === value); });
      items.forEach(function (el) {
        var vals = (el.dataset[attr] || "").split(" ");
        el.classList.toggle("is-hidden", value !== "" && vals.indexOf(value) === -1);
      });
      var url = new URL(location.href);
      if (value) url.searchParams.set(param, value); else url.searchParams.delete(param);
      history.replaceState(null, "", url);
    }

    chips.forEach(function (c) {
      c.addEventListener("click", function () { apply(c.dataset.value); });
    });

    var initial = new URLSearchParams(location.search).get(param);
    if (initial && group.querySelector('.chip[data-value="' + CSS.escape(initial) + '"]')) apply(initial);
  });
})();
