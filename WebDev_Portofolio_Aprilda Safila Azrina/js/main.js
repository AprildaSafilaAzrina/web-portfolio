/**
 * js/main.js
 * Inisialisasi render konten, navigasi Table of Contents, filter kategori proyek,
 * modal detail/lightbox, scroll reveal, dan navbar.
 */
(function (global) {
  "use strict";

  var applyProjectFilter = null;

  function prefersReducedMotion() {
    return (
      typeof global.matchMedia === "function" &&
      global.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function initTableOfContentsScroll() {
    var tocNodes = document.querySelectorAll(".toc-node[data-target-id]");
    var reduced = prefersReducedMotion();

    tocNodes.forEach(function (link) {
      link.addEventListener("click", function (event) {
        var targetId = link.getAttribute("data-target-id");
        var targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) {
          return;
        }
        event.preventDefault();

        /* Jika proyek target sedang disembunyikan oleh filter, reset ke "all" dulu */
        if (targetEl.hasAttribute("hidden") && typeof applyProjectFilter === "function") {
          applyProjectFilter("all");
        }

        targetEl.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "start"
        });
      });
    });
  }

  function initProjectFilters() {
    var filterGroup = document.getElementById("project-filter-pills");
    var statusEl = document.getElementById("filter-status");
    var quoteSection = document.getElementById("quote-interlude");
    var showcaseItems = document.querySelectorAll(".band--showcase-item[data-category]");

    if (!filterGroup || showcaseItems.length === 0) {
      return;
    }

    var totalCount = showcaseItems.length;

    applyProjectFilter = function (categoryId) {
      var visibleCount = 0;

      filterGroup.querySelectorAll(".filter-pill-btn").forEach(function (btn) {
        var active = btn.getAttribute("data-filter-category") === categoryId;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      if (quoteSection) {
        quoteSection.hidden = categoryId !== "all";
      }

      showcaseItems.forEach(function (item) {
        var match = categoryId === "all" || item.getAttribute("data-category") === categoryId;
        item.hidden = !match;
        if (match) {
          visibleCount += 1;
          item.querySelectorAll("[data-reveal]").forEach(function (node) {
            node.classList.add("is-visible");
          });
        }
      });

      if (statusEl) {
        statusEl.textContent = "Menampilkan " + visibleCount + " dari " + totalCount + " proyek";
      }
    };

    filterGroup.addEventListener("click", function (event) {
      var btn = event.target.closest(".filter-pill-btn[data-filter-category]");
      if (!btn) {
        return;
      }
      applyProjectFilter(btn.getAttribute("data-filter-category"));
    });
  }

  function initProjectModal() {
    var backdrop = document.getElementById("project-modal-backdrop");
    var modalEl = document.getElementById("project-modal");
    var closeBtn = document.getElementById("project-modal-close");
    var projectsContainer = document.getElementById("showcase-projects");

    if (!backdrop || !modalEl || !closeBtn || !projectsContainer || !global.PORTFOLIO_DATA) {
      return;
    }

    var projectsById = {};
    (global.PORTFOLIO_DATA.projects || []).forEach(function (project) {
      projectsById[project.id] = project;
    });

    var lastTrigger = null;

    function openModal(projectId, triggerEl) {
      var project = projectsById[projectId];
      if (!project || !global.PortfolioRenderer || typeof global.PortfolioRenderer.renderProjectModal !== "function") {
        return;
      }

      lastTrigger = triggerEl || document.activeElement;
      global.PortfolioRenderer.renderProjectModal(project);
      backdrop.hidden = false;
      document.body.classList.add("modal-open");
      modalEl.scrollTop = 0;
      closeBtn.focus();
    }

    function closeModal() {
      if (backdrop.hidden) {
        return;
      }
      backdrop.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    projectsContainer.addEventListener("click", function (event) {
      /* Jangan intercept klik pada link eksternal (misal GitHub repo) */
      if (event.target.closest("a")) {
        return;
      }
      var triggerBtn = event.target.closest("[data-project-trigger]");
      var card = event.target.closest("[data-open-modal]");
      var projectId = triggerBtn
        ? triggerBtn.getAttribute("data-project-trigger")
        : card
          ? card.getAttribute("data-open-modal")
          : null;

      if (projectId) {
        openModal(projectId, triggerBtn || card);
      }
    });

    closeBtn.addEventListener("click", closeModal);

    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !backdrop.hidden) {
        closeModal();
      }
    });
  }

  function initSiteNav() {
    var nav = document.getElementById("site-nav");
    var toggle = document.getElementById("site-nav-toggle");
    if (!nav || !toggle) {
      return;
    }

    var links = nav.querySelectorAll("[data-nav-link]");

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target)) {
        setOpen(false);
      }
    });

    /* Penanda menu aktif berdasarkan section yang sedang terlihat */
    var sectionMap = {
      "hero": "hero",
      "about": "about",
      "resume": "resume",
      "table-of-contents": "projects",
      "project-filter-bar": "projects",
      "showcase-projects": "projects",
      "documentation-banner": "documentation",
      "footer-closing": "documentation"
    };

    function setActive(key) {
      links.forEach(function (link) {
        var active = link.getAttribute("data-nav-link") === key;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if (typeof global.IntersectionObserver !== "function") {
      return;
    }

    var observer = new global.IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(sectionMap[entry.target.id]);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    Object.keys(sectionMap).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    });

    setActive("hero");
  }

  function initScrollReveal() {
    var revealItems = document.querySelectorAll("[data-reveal]");
    if (revealItems.length === 0) {
      return;
    }

    if (prefersReducedMotion() || typeof global.IntersectionObserver !== "function") {
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    document.documentElement.classList.add("reveal-ready");

    var observer = new global.IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (global.PortfolioRenderer && global.PORTFOLIO_DATA) {
      global.PortfolioRenderer.renderAll(global.PORTFOLIO_DATA);
    }
    initProjectFilters();
    initTableOfContentsScroll();
    initProjectModal();
    initScrollReveal();
    initSiteNav();
  });
})(window);
