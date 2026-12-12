(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* theme */
  var root = document.documentElement;
  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("charitz-docs-theme", theme); } catch (e) {}
    var icon = $("#themeToggle i");
    if (icon) icon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
  }
  var toggle = $("#themeToggle");
  if (toggle) toggle.addEventListener("click", function () { setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"); });
  setTheme(root.getAttribute("data-theme") || "light");

  /* mobile nav */
  var navToggle = $("#navToggle");
  var sidebar = $("#docsSidebar");
  if (navToggle && sidebar) navToggle.addEventListener("click", function () { sidebar.classList.toggle("show"); });

  /* lightbox */
  var lightbox = $("#shotLightbox");
  var lightboxImg = $("#shotLightboxImg");
  var lightboxCap = $("#shotLightboxCap");
  var opener = null;
  function openLightbox(button) {
    opener = button;
    lightboxImg.src = button.getAttribute("data-shot");
    lightboxImg.alt = button.getAttribute("data-shot-alt") || "";
    if (lightboxCap) lightboxCap.textContent = button.getAttribute("data-shot-cap") || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    $(".lightbox-close", lightbox).focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }
  $$("[data-shot]").forEach(function (button) { button.addEventListener("click", function () { openLightbox(button); }); });
  if (lightbox) {
    $$("[data-lightbox-close]", lightbox).forEach(function (button) { button.addEventListener("click", closeLightbox); });
    lightbox.addEventListener("click", function (event) { if (event.target === lightbox) closeLightbox(); });
  }

  /* copy code */
  $$("pre").forEach(function (pre) {
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = "Copy";
    button.className = "copy-code";
    button.style.cssText = "position:absolute;top:7px;right:7px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#DCEFE3;font-size:.62rem;font-weight:700;padding:2px 8px;border-radius:5px";
    button.addEventListener("click", function () {
      var text = pre.querySelector("code") ? pre.querySelector("code").textContent : pre.textContent;
      if (navigator.clipboard) navigator.clipboard.writeText(text);
      button.textContent = "Copied";
      setTimeout(function () { button.textContent = "Copy"; }, 1300);
    });
    pre.appendChild(button);
  });

  /* search */
  var modal = $("#searchModal");
  var input = $("#searchInput");
  var results = $("#searchResults");
  var index = null;
  var active = 0;
  function openSearch() {
    if (!modal) return;
    modal.hidden = false;
    input.value = "";
    input.focus();
    document.body.style.overflow = "hidden";
    if (!index) {
      fetch("search-index.json").then(function (r) { return r.json(); }).then(function (data) { index = data; render(""); }).catch(function () { render(""); });
    } else { render(""); }
  }
  function closeSearch() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  function render(query) {
    if (!results) return;
    results.innerHTML = "";
    var q = query.toLowerCase().trim();
    var items = (index || []).filter(function (page) {
      return !q || (page.title + " " + page.group + " " + page.description + " " + (page.headings || []).join(" ") + " " + (page.text || "")).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 12);
    if (!items.length) {
      results.innerHTML = '<div class="search-empty">No pages match "' + query.replace(/[<>&]/g, "") + '".</div>';
      return;
    }
    items.forEach(function (page, i) {
      var a = document.createElement("a");
      a.className = "search-result" + (i === 0 ? " active" : "");
      a.href = page.url;
      a.innerHTML = '<div class="g">' + page.group + '</div><div class="t">' + page.title + '</div><div class="d">' + page.description + '</div>';
      results.appendChild(a);
    });
    active = 0;
  }
  $$("[data-search-open]").forEach(function (button) { button.addEventListener("click", openSearch); });
  if (modal) {
    $$("[data-search-close]", modal).forEach(function (button) { button.addEventListener("click", closeSearch); });
    modal.addEventListener("click", function (event) { if (event.target === modal) closeSearch(); });
  }
  if (input) input.addEventListener("input", function () { render(input.value); });
  document.addEventListener("keydown", function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openSearch(); }
    if (event.key === "Escape") { closeSearch(); if (lightbox && !lightbox.hidden) closeLightbox(); }
    if (modal && !modal.hidden) {
      var links = $$(".search-result", results);
      if (event.key === "ArrowDown") { event.preventDefault(); active = Math.min(active + 1, links.length - 1); }
      if (event.key === "ArrowUp") { event.preventDefault(); active = Math.max(active - 1, 0); }
      links.forEach(function (link, i) { link.classList.toggle("active", i === active); });
      if (event.key === "Enter" && links[active]) window.location.href = links[active].href;
    }
  });
})();