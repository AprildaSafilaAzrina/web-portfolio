/**
 * js/render.js
 * Fungsi render modular DOM untuk portofolio Y2K.
 * Mengambil seluruh data dari window.PORTFOLIO_DATA tanpa dependency eksternal.
 */
(function (global) {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (typeof text === "string") {
      node.textContent = text;
    }
    return node;
  }

  function svgEl(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        node.setAttribute(key, String(attrs[key]));
      });
    }
    return node;
  }

  function hasValue(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  /**
   * Membuat ikon sparkle 4-sudut inline SVG untuk bullet & dekorasi.
   */
  function createSparkleSvg(fillColor, className) {
    var svg = svgEl("svg", {
      viewBox: "0 0 24 24",
      class: className || "",
      "aria-hidden": "true"
    });
    var path = svgEl("path", {
      d: "M12 2 Q13.5 10.5 22 12 Q13.5 13.5 12 22 Q10.5 13.5 2 12 Q10.5 10.5 12 2 Z",
      fill: fillColor || "#C8F34A",
      stroke: "#1F242D",
      "stroke-width": "1.5",
      "stroke-linejoin": "round"
    });
    svg.appendChild(path);
    return svg;
  }

  /**
   * Membuat burst bergerigi untuk latar judul bagian Resume.
   */
  function createBurstSvg(fillColor, className) {
    var svg = svgEl("svg", {
      viewBox: "0 0 120 84",
      class: className || "",
      "aria-hidden": "true"
    });
    var poly = svgEl("polygon", {
      points: "60,4 69,24 91,11 85,32 114,34 91,48 111,68 83,63 87,81 66,68 55,83 47,65 24,78 31,58 6,54 27,41 11,22 36,27 34,7 54,22",
      fill: fillColor || "#FFFFFF"
    });
    svg.appendChild(poly);
    return svg;
  }

  /**
   * Membuat ikon sosial/kontak inline SVG.
   */
  function createContactIcon(kind) {
    var svg = svgEl("svg", {
      viewBox: "0 0 24 24",
      "aria-hidden": "true"
    });
    if (kind === "github") {
      svg.appendChild(
        svgEl("path", {
          fill: "currentColor",
          d: "M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
        })
      );
    } else if (kind === "email") {
      svg.appendChild(
        svgEl("path", {
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.8",
          "stroke-linejoin": "round",
          d: "M4 6h16v12H4z M4 7l8 6 8-6"
        })
      );
    } else {
      svg.appendChild(
        svgEl("path", {
          fill: "currentColor",
          d: "M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-1.7 6h3.4v11H3.3V9Zm5.5 0h3.26v1.5h.05c.45-.86 1.56-1.77 3.22-1.77 3.44 0 4.07 2.3 4.07 5.29V20h-3.4v-5.22c0-1.24-.02-2.84-1.73-2.84-1.74 0-2 1.36-2 2.75V20H8.8V9Z"
        })
      );
    }
    return svg;
  }

  /**
   * Membuat dekorasi SVG 8-garis starburst tipis.
   */
  function createLineStarburst(styleText) {
    var svg = svgEl("svg", {
      viewBox: "0 0 60 60",
      class: "decor-item",
      style: styleText,
      "aria-hidden": "true"
    });
    var group = svgEl("g", {
      stroke: "#1F242D",
      "stroke-width": "1.2",
      "stroke-linecap": "round"
    });
    group.appendChild(svgEl("line", { x1: 30, y1: 4, x2: 30, y2: 56 }));
    group.appendChild(svgEl("line", { x1: 4, y1: 30, x2: 56, y2: 30 }));
    group.appendChild(svgEl("line", { x1: 13, y1: 13, x2: 47, y2: 47 }));
    group.appendChild(svgEl("line", { x1: 47, y1: 13, x2: 13, y2: 47 }));
    svg.appendChild(group);
    return svg;
  }

  function createHollowCircle(styleText) {
    var svg = svgEl("svg", {
      viewBox: "0 0 20 20",
      class: "decor-item",
      style: styleText,
      "aria-hidden": "true"
    });
    svg.appendChild(
      svgEl("circle", {
        cx: 10,
        cy: 10,
        r: 7,
        fill: "none",
        stroke: "#1F242D",
        "stroke-width": "1.3"
      })
    );
    return svg;
  }

  function createPixelCursorSvg(className) {
    var svg = svgEl("svg", {
      viewBox: "0 0 64 64",
      class: className || "",
      "aria-hidden": "true"
    });
    svg.appendChild(
      svgEl("polygon", {
        points: "8,6 54,28 32,35 25,57",
        fill: "#D9DEE8",
        stroke: "#1F242D",
        "stroke-width": "2",
        "stroke-linejoin": "round"
      })
    );
    svg.appendChild(
      svgEl("polygon", {
        points: "8,6 32,35 25,57",
        fill: "#B8C2D1",
        stroke: "#1F242D",
        "stroke-width": "1.5",
        "stroke-linejoin": "round"
      })
    );
    return svg;
  }

  /**
   * Membuat polygon starburst 10-sudut untuk node Table of Contents.
   */
  function createTocStarBadge(number) {
    var wrap = el("span", "toc-star-badge");
    var svg = svgEl("svg", {
      viewBox: "0 0 120 120",
      class: "toc-star-svg",
      "aria-hidden": "true"
    });

    var defs = svgEl("defs");
    var grad = svgEl("linearGradient", {
      id: "tocNodeGrad-" + number,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    });
    grad.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#FFFFFF" }));
    grad.appendChild(svgEl("stop", { offset: "48%", "stop-color": "#FCE6F8" }));
    grad.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#F2B6EA" }));
    defs.appendChild(grad);
    svg.appendChild(defs);

    var poly = svgEl("polygon", {
      points: "60,6 70,28 92,15 86,38 111,42 92,58 112,77 86,78 92,102 69,89 60,113 51,89 28,102 34,78 8,77 28,58 9,42 34,38 28,15 50,28",
      fill: "url(#tocNodeGrad-" + number + ")",
      stroke: "#1F242D",
      "stroke-width": "1.8",
      "stroke-linejoin": "round"
    });
    svg.appendChild(poly);

    var num = el("span", "toc-node-num", String(number));
    wrap.appendChild(svg);
    wrap.appendChild(num);
    return wrap;
  }

  /**
   * Render Section 1: Hero
   */
  function renderHero(heroData) {
    var yearEl = document.getElementById("hero-year");
    var titleEl = document.getElementById("hero-title");
    var handleEl = document.getElementById("hero-handle");

    if (yearEl) {
      yearEl.textContent = heroData.year;
    }
    if (titleEl) {
      titleEl.textContent = heroData.title;
    }
    if (handleEl) {
      handleEl.textContent = heroData.handle;
    }
  }

  /**
   * Render Section 2: About Card
   */
  function renderAbout(aboutData) {
    var headingEl = document.getElementById("about-heading");
    var photoEl = document.getElementById("about-photo");
    var bioEl = document.getElementById("about-bio");
    var metaListEl = document.getElementById("about-meta-list");
    var contactBarEl = document.getElementById("about-contact-bar");

    if (headingEl) {
      headingEl.textContent = "";
      var highlight = el("span", "about-highlight", aboutData.headingHighlight);
      headingEl.appendChild(highlight);
      headingEl.appendChild(document.createTextNode(" " + aboutData.headingRest));
    }

    if (photoEl) {
      photoEl.src = aboutData.photo.src;
      photoEl.alt = aboutData.photo.alt;
    }

    if (bioEl) {
      bioEl.textContent = "";
      aboutData.bioParagraphs.forEach(function (paragraph) {
        bioEl.appendChild(el("p", "", paragraph));
      });
    }

    if (metaListEl) {
      metaListEl.textContent = "";
      var rows = [
        {
          label: "Nama",
          value: aboutData.fullName + " (" + aboutData.nickname + ")"
        },
        {
          label: "Pendidikan",
          value: aboutData.educationShort
        },
        {
          label: "Bahasa",
          badge: aboutData.languageBadge,
          suffix: aboutData.languageDetail
        }
      ];

      rows.forEach(function (row) {
        var li = el("li", "about-meta-row");
        li.appendChild(el("span", "about-meta-label", row.label));
        li.appendChild(el("span", "about-meta-leader"));

        var valWrap = el("span", "about-meta-value");
        if (row.badge) {
          valWrap.appendChild(el("span", "badge-jlpt", row.badge));
          if (row.suffix) {
            valWrap.appendChild(document.createTextNode(" · " + row.suffix));
          }
        } else {
          valWrap.textContent = row.value;
        }

        li.appendChild(valWrap);
        metaListEl.appendChild(li);
      });
    }

    if (contactBarEl) {
      contactBarEl.textContent = "";
      var contact = aboutData.contact || {};

      if (hasValue(contact.github)) {
        var githubLink = el("a", "contact-chip");
        githubLink.href = contact.github.trim();
        githubLink.target = "_blank";
        githubLink.rel = "noopener noreferrer";
        githubLink.setAttribute("aria-label", "GitHub Aprilda Safila Azrina");
        githubLink.appendChild(createContactIcon("github"));
        githubLink.appendChild(el("span", "", "GitHub"));
        contactBarEl.appendChild(githubLink);
      }

      /* Sembunyikan otomatis apabila email bernilai string kosong ("") */
      if (hasValue(contact.email)) {
        var emailValue = contact.email.trim();
        var emailLink = el("a", "contact-chip");
        emailLink.href = "mailto:" + emailValue;
        emailLink.setAttribute("aria-label", "Email " + emailValue);
        emailLink.appendChild(createContactIcon("email"));
        emailLink.appendChild(el("span", "", emailValue));
        contactBarEl.appendChild(emailLink);
      }

      /* Sembunyikan otomatis apabila LinkedIn bernilai string kosong ("") */
      if (hasValue(contact.linkedin)) {
        var linkedinLink = el("a", "contact-chip");
        linkedinLink.href = contact.linkedin.trim();
        linkedinLink.target = "_blank";
        linkedinLink.rel = "noopener noreferrer";
        linkedinLink.setAttribute("aria-label", "LinkedIn Aprilda Safila Azrina");
        linkedinLink.appendChild(createContactIcon("linkedin"));
        linkedinLink.appendChild(el("span", "", "LinkedIn"));
        contactBarEl.appendChild(linkedinLink);
      }

      contactBarEl.hidden = contactBarEl.children.length === 0;
    }
  }

  /**
   * Render Section 3: Resume Grid
   */
  function renderResume(resumeData) {
    var taglineEl = document.getElementById("resume-tagline");
    var titleEl = document.getElementById("resume-title");
    var eduListEl = document.getElementById("resume-education-list");
    var expListEl = document.getElementById("resume-experiences-list");
    var skillsListEl = document.getElementById("resume-skills-list");
    var softwareListEl = document.getElementById("resume-software-list");

    if (taglineEl) {
      taglineEl.textContent = resumeData.tagline;
    }
    if (titleEl) {
      titleEl.textContent = resumeData.title;
    }

    /* Inject heading bursts */
    document.querySelectorAll("[data-burst-color]").forEach(function (holder) {
      if (holder.children.length === 0) {
        holder.appendChild(createBurstSvg(holder.getAttribute("data-burst-color"), "resume-block-burst"));
      }
    });

    if (eduListEl) {
      eduListEl.textContent = "";
      resumeData.education.forEach(function (item) {
        var li = el("li", "timeline-item");
        li.appendChild(createSparkleSvg("#C8F34A", "timeline-sparkle"));

        var content = el("div", "timeline-content");
        content.appendChild(el("strong", "timeline-org", item.institution));
        content.appendChild(el("span", "timeline-role", item.detail));
        li.appendChild(content);
        eduListEl.appendChild(li);
      });
    }

    if (expListEl) {
      expListEl.textContent = "";
      resumeData.experiences.forEach(function (item) {
        var li = el("li", "timeline-item");
        li.appendChild(createSparkleSvg("#C8F34A", "timeline-sparkle"));

        var content = el("div", "timeline-content");
        if (hasValue(item.period)) {
          content.appendChild(el("span", "timeline-period", item.period));
        }
        content.appendChild(el("strong", "timeline-org", item.org));
        content.appendChild(el("span", "timeline-role", item.role));
        li.appendChild(content);
        expListEl.appendChild(li);
      });
    }

    if (skillsListEl) {
      skillsListEl.textContent = "";
      resumeData.skills.forEach(function (skill) {
        skillsListEl.appendChild(el("li", "skill-pill", skill));
      });
    }

    if (softwareListEl) {
      softwareListEl.textContent = "";
      resumeData.software.forEach(function (tool) {
        var li = el("li", "software-tile");
        li.appendChild(el("span", "software-code", tool.code));
        li.appendChild(el("span", "software-name", tool.name));
        softwareListEl.appendChild(li);
      });
    }
  }

  /**
   * Render Section 4: Table of Contents (6 node bergerigi + garis diagonal SVG)
   */
  function renderTableOfContents(tocData) {
    var titleEl = document.getElementById("toc-title");
    var diagramEl = document.getElementById("toc-diagram");

    if (titleEl) {
      titleEl.textContent = tocData.title;
    }

    if (diagramEl) {
      diagramEl.textContent = "";

      /* SVG connector lines matching node coordinates */
      var linesSvg = svgEl("svg", {
        viewBox: "0 0 1000 400",
        preserveAspectRatio: "none",
        class: "toc-lines-svg",
        "aria-hidden": "true"
      });

      var nodeMap = {};
      tocData.nodes.forEach(function (node) {
        nodeMap[node.number] = node;
      });

      tocData.edges.forEach(function (pair) {
        var fromNode = nodeMap[pair[0]];
        var toNode = nodeMap[pair[1]];
        if (!fromNode || !toNode) {
          return;
        }
        linesSvg.appendChild(
          svgEl("line", {
            x1: fromNode.coords.x,
            y1: fromNode.coords.y,
            x2: toNode.coords.x,
            y2: toNode.coords.y,
            class: "toc-line"
          })
        );
      });

      diagramEl.appendChild(linesSvg);

      /* 6 jagged starburst nodes */
      tocData.nodes.forEach(function (node) {
        var anchor = el("a", "toc-node");
        anchor.href = "#" + node.targetId;
        anchor.setAttribute("data-node", String(node.number));
        anchor.setAttribute("data-target-id", node.targetId);
        anchor.setAttribute("aria-label", "Bagian " + node.number + ": " + node.label);

        anchor.appendChild(createTocStarBadge(node.number));
        anchor.appendChild(el("span", "toc-node-label", node.label));
        diagramEl.appendChild(anchor);
      });
    }
  }

  /**
   * Render Filter Kategori Proyek
   */
  function renderProjectFilters(categories) {
    var filterPillsEl = document.getElementById("project-filter-pills");
    if (!filterPillsEl || !Array.isArray(categories)) {
      return;
    }

    filterPillsEl.textContent = "";
    categories.forEach(function (category, idx) {
      var btn = el("button", "filter-pill-btn" + (idx === 0 ? " is-active" : ""), category.label);
      btn.type = "button";
      btn.setAttribute("data-filter-category", category.id);
      btn.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
      filterPillsEl.appendChild(btn);
    });
  }

  /**
   * Render Showcase Proyek 01 - 07 (01-05 sebelum Quote Interlude, 06-07 setelahnya)
   */
  function buildShowcaseArticle(project, index) {
    var article = el("article", "band--showcase-item");
    article.id = project.id;
    article.setAttribute("data-category", project.categoryId);
    article.setAttribute("aria-labelledby", project.id + "-heading");

    /* Dekorasi latar kiri-kanan */
    var decor = el("div", "decor-layer");
    decor.setAttribute("aria-hidden", "true");
    decor.appendChild(createLineStarburst("top: 42%; left: 5%; width: 46px;"));
    decor.appendChild(createHollowCircle("top: 34%; left: 7%; width: 15px;"));
    var sparkleLeft = createSparkleSvg("#C8F34A", "decor-item");
    sparkleLeft.setAttribute("style", "top: 28%; left: 10%; width: 24px;");
    decor.appendChild(sparkleLeft);
    decor.appendChild(createLineStarburst("bottom: 14%; right: 6%; width: 52px;"));
    var sparkleRight = createSparkleSvg("#C8F34A", "decor-item");
    sparkleRight.setAttribute("style", "top: 32%; right: 9%; width: 22px;");
    decor.appendChild(sparkleRight);
    decor.appendChild(createHollowCircle("top: 48%; right: 5%; width: 16px;"));
    article.appendChild(decor);

    /* Banner oval header + pita hijau */
    var banner = el("div", "showcase-banner");
    banner.setAttribute("data-reveal", "");
    var ribbon = el("div", "lime-ribbon lime-ribbon--showcase");
    ribbon.setAttribute("aria-hidden", "true");
    banner.appendChild(ribbon);

    var ovalWrap = el("div", "showcase-oval-wrap");
    var burst = createBurstSvg("#FFFFFF", "showcase-burst-bg");
    ovalWrap.appendChild(burst);

    var oval = el("div", "showcase-banner-oval");
    var bannerHeading = el("h2", "showcase-banner-title", project.sectionHeading);
    bannerHeading.id = project.id + "-heading";
    oval.appendChild(bannerHeading);
    ovalWrap.appendChild(oval);
    banner.appendChild(ovalWrap);
    article.appendChild(banner);

    /* Konten Showcase */
    var inner = el("div", "container");

    if (project.layoutVariant === "identity-bento") {
      var identity = el("div", "showcase-identity");
      identity.setAttribute("data-reveal", "");

      var badge = el("div", "showcase-icon-badge");
      badge.appendChild(el("span", "", project.badgeCode));
      badge.appendChild(createPixelCursorSvg("showcase-icon-cursor"));
      identity.appendChild(badge);

      var idText = el("div", "showcase-identity-text");
      idText.appendChild(el("h3", "showcase-project-name", project.title));
      idText.appendChild(el("p", "showcase-project-sub", "- " + project.subtitle));
      identity.appendChild(idText);

      inner.appendChild(identity);
    }

    var cardWrap = el("div", "showcase-card-wrap");
    cardWrap.setAttribute("data-reveal", "");

    var cardClass = "showcase-card" + (index % 2 === 1 ? " showcase-card--reverse" : "");
    var card = el("div", cardClass);
    card.setAttribute("data-open-modal", project.id);

    var media = el("figure", "showcase-media");
    var img = document.createElement("img");
    img.src = project.image.src;
    img.alt = project.image.alt;
    img.width = 480;
    img.height = 360;
    img.loading = "lazy";
    media.appendChild(img);
    card.appendChild(media);

    var body = el("div", "showcase-body");
    var metaTop = el("div", "showcase-meta-top");
    metaTop.appendChild(el("span", "showcase-num-tag", project.number));
    metaTop.appendChild(el("span", "showcase-cat-tag", project.categoryLabel));
    if (hasValue(project.archiveBadge)) {
      metaTop.appendChild(el("span", "showcase-archive-tag", project.archiveBadge));
    }
    body.appendChild(metaTop);

    /* Level heading mengikuti hierarki: h3 sudah dipakai blok identitas pada varian "identity-bento" */
    var cardHeadingTag = project.layoutVariant === "identity-bento" ? "h4" : "h3";
    body.appendChild(el(cardHeadingTag, "showcase-card-title", project.title));
    body.appendChild(el("p", "showcase-card-desc", project.summary));

    var toolRow = el("ul", "showcase-chip-row");
    project.tools.forEach(function (tool) {
      toolRow.appendChild(el("li", "showcase-tool-chip", tool));
    });
    body.appendChild(toolRow);

    var actions = el("div", "showcase-actions");
    var detailBtn = el("button", "showcase-detail-btn", "Lihat Detail");
    detailBtn.type = "button";
    detailBtn.setAttribute("data-project-trigger", project.id);
    detailBtn.setAttribute("aria-haspopup", "dialog");
    actions.appendChild(detailBtn);

    if (hasValue(project.repoUrl)) {
      var repoLink = el("a", "showcase-repo-link", project.repoLabel || "Repository GitHub");
      repoLink.href = project.repoUrl.trim();
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      actions.appendChild(repoLink);
    }

    body.appendChild(actions);
    card.appendChild(body);
    cardWrap.appendChild(card);

    /* Pill nama proyek + nomor piksel 01-07 */
    cardWrap.appendChild(el("div", "showcase-footer-pill", project.title));
    cardWrap.appendChild(el("div", "showcase-page-number", project.number));

    inner.appendChild(cardWrap);
    article.appendChild(inner);
    return article;
  }

  function renderShowcaseProjects(projects) {
    var primaryEl = document.getElementById("showcase-projects-primary");
    var secondaryEl = document.getElementById("showcase-projects-secondary");
    if (!primaryEl || !secondaryEl || !Array.isArray(projects)) {
      return;
    }

    primaryEl.textContent = "";
    secondaryEl.textContent = "";

    projects.forEach(function (project, index) {
      var article = buildShowcaseArticle(project, index);
      if (project.slotPlacement === "after-quote") {
        secondaryEl.appendChild(article);
      } else {
        primaryEl.appendChild(article);
      }
    });
  }

  /**
   * Render Quote Interlude ("I was created to create")
   */
  function renderQuoteInterlude(quoteData) {
    var stageEl = document.getElementById("quote-stage");
    if (!stageEl || !quoteData) {
      return;
    }

    stageEl.textContent = "";

    if (quoteData.image && hasValue(quoteData.image.src)) {
      var cutout = el("figure", "quote-oval-cutout");
      var img = document.createElement("img");
      img.src = quoteData.image.src;
      img.alt = quoteData.image.alt || "";
      img.width = 320;
      img.height = 320;
      img.loading = "lazy";
      cutout.appendChild(img);
      stageEl.appendChild(cutout);
    }

    var lockup = el("blockquote", "quote-lockup");
    lockup.appendChild(el("span", "quote-line quote-line--outline", quoteData.lineTop));

    var accentWrap = el("span", "quote-line--accent-wrap");
    accentWrap.appendChild(createBurstSvg("#FFFFFF", "quote-burst-bg"));
    accentWrap.appendChild(el("span", "quote-line quote-line--accent", quoteData.lineAccent));
    lockup.appendChild(accentWrap);

    lockup.appendChild(el("span", "quote-line quote-line--outline", quoteData.lineBottom));
    stageEl.appendChild(lockup);

    if (hasValue(quoteData.stickerLabel)) {
      var sticker = el("div", "quote-sticker");
      sticker.appendChild(createSparkleSvg("#FFFFFF", "timeline-sparkle"));
      sticker.appendChild(el("span", "", quoteData.stickerLabel));
      stageEl.appendChild(sticker);
    }
  }

  /**
   * Render Banner Dokumentasi Organisasi & Kepanitiaan (16:9)
   */
  function renderDocumentationBanner(docData) {
    var headingEl = document.getElementById("doc-banner-heading");
    var wrapEl = document.getElementById("doc-banner-wrap");
    if (!wrapEl || !docData) {
      return;
    }

    if (headingEl && hasValue(docData.heading)) {
      headingEl.textContent = docData.heading;
    }

    wrapEl.textContent = "";

    var frame = el("figure", "doc-banner-frame");
    var img = document.createElement("img");
    img.src = docData.image.src;
    img.alt = docData.image.alt;
    img.width = 800;
    img.height = 450;
    img.loading = "lazy";
    frame.appendChild(img);
    wrapEl.appendChild(frame);

    if (hasValue(docData.caption)) {
      wrapEl.appendChild(el("p", "doc-banner-caption", docData.caption));
    }

    wrapEl.appendChild(el("div", "showcase-footer-pill", docData.pillTitle));
    if (hasValue(docData.pageNumber)) {
      wrapEl.appendChild(el("div", "showcase-page-number", docData.pageNumber));
    }
  }

  /**
   * Render Footer Closing ("Thank you") + Kredit
   */
  function renderFooterClosing(footerData, metaData) {
    var titleEl = document.getElementById("footer-thankyou-title");
    var creditEl = document.getElementById("footer-credit");

    if (titleEl && footerData) {
      titleEl.textContent = "";
      titleEl.appendChild(el("span", "", footerData.titleTop));
      titleEl.appendChild(document.createTextNode(" "));
      titleEl.appendChild(el("span", "footer-thankyou-sub", footerData.titleBottom));
    }

    var creditText = (footerData && footerData.creditText) || (metaData && metaData.creditText);
    if (creditEl && hasValue(creditText)) {
      creditEl.textContent = creditText;
    }
  }

  /**
   * Render isi Modal Detail / Lightbox
   */
  function renderProjectModal(project) {
    var numEl = document.getElementById("project-modal-num");
    var catEl = document.getElementById("project-modal-cat");
    var contentEl = document.getElementById("project-modal-content");

    if (!project || !contentEl) {
      return;
    }

    if (numEl) {
      numEl.textContent = project.number;
    }
    if (catEl) {
      catEl.textContent = hasValue(project.archiveBadge)
        ? project.categoryLabel + " · " + project.archiveBadge
        : project.categoryLabel;
    }

    contentEl.textContent = "";

    var figure = el("figure", "project-modal-figure");
    var img = document.createElement("img");
    img.src = project.image.src;
    img.alt = project.image.alt;
    img.width = 480;
    img.height = 360;
    figure.appendChild(img);
    contentEl.appendChild(figure);

    var headerBlock = el("div", "");
    var titleEl = el("h3", "project-modal-title", project.title);
    titleEl.id = "project-modal-title";
    headerBlock.appendChild(titleEl);
    headerBlock.appendChild(el("p", "project-modal-subtitle", project.subtitle));
    contentEl.appendChild(headerBlock);

    if (Array.isArray(project.details) && project.details.length > 0) {
      var detailsList = el("ul", "project-modal-details");
      project.details.forEach(function (line) {
        detailsList.appendChild(el("li", "", line));
      });
      contentEl.appendChild(detailsList);
    }

    if (Array.isArray(project.highlights) && project.highlights.length > 0) {
      var hlWrap = el("div", "");
      hlWrap.appendChild(el("p", "project-modal-section-label", "Cakupan Utama"));
      var hlList = el("ul", "showcase-chip-row");
      project.highlights.forEach(function (hl) {
        hlList.appendChild(el("li", "showcase-tool-chip", hl));
      });
      hlWrap.appendChild(hlList);
      contentEl.appendChild(hlWrap);
    }

    if (Array.isArray(project.tools) && project.tools.length > 0) {
      var toolsWrap = el("div", "");
      toolsWrap.appendChild(el("p", "project-modal-section-label", "Tools & Teknologi"));
      var toolsList = el("ul", "showcase-chip-row");
      project.tools.forEach(function (tool) {
        toolsList.appendChild(el("li", "skill-pill", tool));
      });
      toolsWrap.appendChild(toolsList);
      contentEl.appendChild(toolsWrap);
    }

    var footer = el("div", "project-modal-footer");
    footer.appendChild(el("span", "", "Tekan tombol Escape atau Tutup untuk kembali."));

    if (hasValue(project.repoUrl)) {
      var repoBtn = el("a", "showcase-repo-link", project.repoLabel || "Repository GitHub");
      repoBtn.href = project.repoUrl.trim();
      repoBtn.target = "_blank";
      repoBtn.rel = "noopener noreferrer";
      footer.appendChild(repoBtn);
    }

    contentEl.appendChild(footer);
  }

  global.PortfolioRenderer = {
    renderAll: function (data) {
      if (!data) {
        return;
      }
      if (data.meta && data.meta.pageTitle) {
        document.title = data.meta.pageTitle;
      }
      renderHero(data.hero);
      renderAbout(data.about);
      renderResume(data.resume);
      renderTableOfContents(data.tableOfContents);
      renderProjectFilters(data.projectCategories);
      renderShowcaseProjects(data.projects);
      renderQuoteInterlude(data.quoteInterlude);
      renderDocumentationBanner(data.documentationBanner);
      renderFooterClosing(data.footerClosing, data.meta);
    },
    renderProjectModal: renderProjectModal
  };
})(window);
