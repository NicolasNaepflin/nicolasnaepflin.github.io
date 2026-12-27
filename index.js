import {
  bio,
  toolbox,
  socialLinks,
  publications,
  workExperience,
  education,
  otherProjects,
} from "./data.js";

const NAME_PATTERN = /(Nicolas Näpflin|N\. Näpflin)/g;

/**
 * Creates a DOM element with optional attributes and children.
 */
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue;
    if (key === "className") {
      node.className = value;
    } else if (value === true) {
      node.setAttribute(key, "");
    } else {
      node.setAttribute(key, String(value));
    }
  }
  for (const child of children) {
    if (child == null || child === false) continue;
    node.append(child);
  }
  return node;
}

/**
 * Appends text to parent, wrapping occurrences of Nicolas Näpflin in highlightTag.
 */
function appendHighlightedName(parent, text, highlightTag) {
  const parts = text.split(NAME_PATTERN);
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;
    if (i % 2 === 1) {
      parent.append(el(highlightTag, {}, part));
    } else {
      parent.append(document.createTextNode(part));
    }
  }
}

/**
 * Creates an external anchor that always opens safely in a new tab.
 */
function createExternalLink(href, content, extraAttrs = {}) {
  const children = Array.isArray(content) ? content : [content];
  return el(
    "a",
    {
      href,
      target: "_blank",
      rel: "noopener noreferrer",
      ...extraAttrs,
    },
    ...children
  );
}

function renderBio(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.replaceChildren();
  for (const paragraph of items) {
    container.append(el("p", {}, paragraph));
  }
}

function renderToolbox(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container || !items || items.length === 0) return;
  container.append(el("span", { className: "toolbox-label" }, "Tools"));
  for (const tool of items) {
    container.append(el("span", { className: "toolbox-pill" }, tool));
  }
}

function renderTags(tags) {
  if (!tags || tags.length === 0) return null;
  const wrap = el("div", { className: "tag-list" });
  for (const tag of tags) {
    wrap.append(el("span", { className: "badge" }, tag));
  }
  return wrap;
}

function renderPublications(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const detailsElements = [];

  for (const pub of items) {
    const metaShort = el("div", { className: "pub-meta" });
    appendHighlightedName(metaShort, pub.authorsShort, "strong");
    metaShort.append(
      document.createTextNode(", "),
      el("em", {}, pub.journalShort),
      document.createTextNode(` (${pub.year})`)
    );

    const summary = el(
      "summary",
      { className: "pub-summary" },
      el(
        "div",
        { className: "pub-summary-text" },
        el("p", { className: "pub-title" }, pub.title),
        metaShort
      ),
      el("i", {
        className: "fa-solid fa-chevron-down pub-chevron",
        "aria-hidden": "true",
      })
    );

    const fullCitation = el("p", { className: "pub-citation" });
    appendHighlightedName(fullCitation, pub.authorsFull, "u");
    fullCitation.append(
      document.createTextNode(" "),
      el("em", {}, pub.journalFull),
      document.createTextNode(` (${pub.year})`)
    );

    const body = el(
      "div",
      { className: "pub-body" },
      el("img", {
        src: pub.image,
        alt: `Graphical abstract for ${pub.title}`,
        className: "pub-image",
        loading: "lazy",
        decoding: "async",
      }),
      el(
        "div",
        { className: "pub-details" },
        fullCitation,
        createExternalLink(pub.doi, "Read more", { className: "pub-link" }),
        renderTags(pub.tags)
      )
    );

    const details = el("details", { className: "pub-item" }, summary, body);
    detailsElements.push(details);
    container.append(details);
  }

  for (const current of detailsElements) {
    current.addEventListener("toggle", () => {
      if (!current.open) return;
      for (const other of detailsElements) {
        if (other !== current && other.open) {
          other.open = false;
        }
      }
    });
  }
}

function renderTimeline(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (const item of items) {
    const labelChildren = [
      el(
        "h3",
        { className: "timeline-title" },
        item.title,
        " ",
        el("span", { className: "timeline-duration" }, item.duration)
      ),
      el("p", { className: "timeline-sublabel" }, item.subtitle),
    ];

    if (item.details && item.details.length > 0) {
      const list = el("ul", { className: "timeline-details" });
      for (const detail of item.details) {
        list.append(el("li", {}, detail));
      }
      labelChildren.push(list);
    }

    if (item.links && item.links.length > 0) {
      const linksWrap = el("div", { className: "timeline-links" });
      for (const link of item.links) {
        linksWrap.append(
          createExternalLink(link.url, link.label, { className: "timeline-link" })
        );
      }
      labelChildren.push(linksWrap);
    }

    const tags = renderTags(item.tags);
    if (tags) labelChildren.push(tags);

    const entry = el(
      "article",
      { className: "timeline-entry" },
      el(
        "div",
        { className: "timeline-entry-inner" },
        el(
          "div",
          { className: "timeline-icon" },
          el("i", {
            className: `fa-solid fa-${item.icon}`,
            "aria-hidden": "true",
          })
        ),
        el("div", { className: "timeline-label" }, ...labelChildren)
      )
    );

    container.append(entry);
  }

  container.append(
    el(
      "div",
      { className: "timeline-entry timeline-entry-end", "aria-hidden": "true" },
      el(
        "div",
        { className: "timeline-entry-inner" },
        el("div", { className: "timeline-icon" })
      )
    )
  );
}

function renderSocialIcons(items, location, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (const item of items) {
    if (!item.locations.includes(location)) continue;
    const img = el("img", {
      src: item.icon,
      alt: item.label,
    });
    container.append(
      createExternalLink(item.url, img, {
        className: "social-link",
        "aria-label": item.label,
        title: item.label,
      })
    );
  }
}

function renderFooterLinks(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const list = el("ul", { className: "footer-link-list" });
  for (const item of items) {
    if (!item.locations.includes("footer")) continue;
    list.append(
      el("li", {}, createExternalLink(item.url, item.footerLabel))
    );
  }

  container.append(
    el("p", { className: "footer-copy" }, "© 2026 Nicolas Näpflin"),
    el("nav", { "aria-label": "External links" }, list)
  );
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  if (!btn) return;
  const label = btn.querySelector("span");
  const email = ["naepflin.nicolas", "gmail.com"].join("@");
  let timer = null;

  const showCopied = () => {
    btn.classList.add("copied");
    if (label) label.textContent = "Copied!";
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.classList.remove("copied");
      if (label) label.textContent = "Copy email";
    }, 2000);
  };

  btn.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        showCopied();
        return;
      }
    } catch {
      // Fallback below when Clipboard API is unavailable or denied.
    }

    const input = document.createElement("textarea");
    input.value = email;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.append(input);
    input.select();
    try {
      document.execCommand("copy");
      showCopied();
    } finally {
      input.remove();
    }
  });
}

function initMobileMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const sidebar = document.getElementById("sidebar");
  if (!toggle || !sidebar) return;

  const setOpen = (isOpen) => {
    document.body.classList.toggle("nav-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  };

  toggle.addEventListener("click", () => {
    setOpen(!document.body.classList.contains("nav-open"));
  });

  sidebar.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      if (document.body.classList.contains("nav-open")) {
        setOpen(false);
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!document.body.classList.contains("nav-open")) return;
    if (!sidebar.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".main-nav a[href^='#']"));
  if (sections.length === 0 || navLinks.length === 0) return;

  const setActive = (sectionId) => {
    for (const link of navLinks) {
      const isMatch = link.getAttribute("href") === `#${sectionId}`;
      link.parentElement.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  };

  setActive(sections[0].id);

  const visibleSections = new Map();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        visibleSections.set(entry.target.id, entry.intersectionRatio);
      }

      let activeId = null;
      let maxRatio = 0;
      for (const section of sections) {
        const ratio = visibleSections.get(section.id) || 0;
        if (ratio > maxRatio) {
          maxRatio = ratio;
          activeId = section.id;
        }
      }

      if (activeId) {
        setActive(activeId);
      }
    },
    {
      rootMargin: "-15% 0px -55% 0px",
      threshold: [0, 0.25, 0.5, 0.75, 1],
    }
  );

  for (const section of sections) {
    observer.observe(section);
  }
}

renderBio(bio, "bio");
renderToolbox(toolbox, "toolbox");
renderPublications(publications, "publications-list");
renderTimeline(workExperience, "work-experience-list");
renderTimeline(education, "education-list");
renderTimeline(otherProjects, "other-projects-list");
renderSocialIcons(socialLinks, "sidebar", "sidebar-social");
renderSocialIcons(socialLinks, "contact", "contact-social");
renderFooterLinks(socialLinks, "footer-links");

initCopyEmail();
initMobileMenu();
initScrollSpy();
