(function () {
  "use strict";

  const routes = ["home", "learn", "game", "progress"];
  let menuButton;
  let navigation;

  function getRouteFromHash() {
    const requestedRoute = window.location.hash.slice(1).toLowerCase();
    return routes.indexOf(requestedRoute) === -1 ? "home" : requestedRoute;
  }

  function closeMenu() {
    if (!menuButton || !navigation) {
      return;
    }

    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }

  function renderRoute() {
    const activeRoute = getRouteFromHash();

    document.querySelectorAll("[data-page]").forEach(function (page) {
      page.hidden = page.getAttribute("data-page") !== activeRoute;
    });

    document.querySelectorAll("[data-route]").forEach(function (link) {
      if (link.getAttribute("data-route") === activeRoute) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    closeMenu();
  }

  function init() {
    menuButton = document.querySelector(".menu-toggle");
    navigation = document.getElementById("primary-navigation");

    if (!window.location.hash || routes.indexOf(window.location.hash.slice(1).toLowerCase()) === -1) {
      window.location.hash = "home";
    }

    if (menuButton && navigation) {
      menuButton.addEventListener("click", function () {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        navigation.classList.toggle("is-open", !isOpen);
      });

      navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
          closeMenu();
          menuButton.focus();
        }
      });
    }

    window.addEventListener("hashchange", renderRoute);
    renderRoute();
  }

  window.CheckIt = window.CheckIt || {};
  window.CheckIt.navigation = { init: init };
})();
