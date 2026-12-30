(function () {
  var MIRROR_ORIGIN = "https://kollekzioner-kit-cybernaze-legal-f6fe.twc1.net";
  var PREFIX = "/cybernaze-legal";

  function isGithubPages() {
    return /(^|\.)github\.io$/i.test(location.hostname);
  }

  function stripPrefix(path) {
    if (path === PREFIX) return "/";
    if (path.indexOf(PREFIX + "/") === 0) {
      path = path.slice(PREFIX.length) || "/";
    }
    if (path === "/index.html") return "/";
    return path || "/";
  }

  function mirrorUrlForCurrentPage() {
    return MIRROR_ORIGIN + stripPrefix(location.pathname) + location.search + location.hash;
  }

  function upsertMeta(attr, key, value) {
    var el = document.querySelector("meta[" + attr + '="' + key + '"]');
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", value);
  }

  function absolutizePreviewTags() {
    var image = document.querySelector('meta[property="og:image"]');
    if (!image) return;
    var raw = image.getAttribute("content");
    if (!raw) return;
    var absImage = new URL(raw, location.href).href;
    image.setAttribute("content", absImage);
    upsertMeta("property", "og:url", location.origin + location.pathname);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:image", absImage);
  }

  function setupMirrorLink() {
    var banner = document.getElementById("ru-mirror-banner");
    var link = document.getElementById("ru-mirror-link");
    if (!banner || !link) return;

    if (!isGithubPages()) {
      banner.hidden = true;
      document.documentElement.classList.remove("is-github-pages");
      return;
    }

    var lang = (document.documentElement.lang || "ru").toLowerCase();
    link.textContent = lang.indexOf("en") === 0 ? "Version for Russia" : "Версия для России";
    link.href = mirrorUrlForCurrentPage();
    banner.hidden = false;
    document.documentElement.classList.add("is-github-pages");
  }

  absolutizePreviewTags();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupMirrorLink);
  } else {
    setupMirrorLink();
  }
})();
