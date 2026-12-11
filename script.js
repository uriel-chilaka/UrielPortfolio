// Replace labelled temporary content and configure verified links here.
// Contact messages are submitted to the configured Formspree endpoint.
// EDIT YOUR LINKS AND IMAGE PATHS HERE.
// Put image files inside assets/images. Paths are relative to index.html.
// Keep blank strings for links or images you have not added yet.
const PORTFOLIO = {
  email: "uchilaka@mun.ca",
  github: "https://github.com/uriel-chilaka", // Example: https://github.com/your-username
  linkedin: "https://www.linkedin.com/in/urielchilaka/", // Example: https://www.linkedin.com/in/your-profile
  resume: "", // Example: assets/documents/resume.pdf
  companyLogos: {
    "education-mun": "assets/images/logos/munlogo.webp",
    "paradigm": "assets/images/logos/paradigmlogo.png", // EDIT: assets/images/logos/paradigm.svg
    "company-one": "assets/images/logos/cve-logo.jpg", // Example: assets/images/logos/company-one.png
    "company-two": "assets/images/logos/munlogo.webp", // Example: assets/images/logos/company-two.svg
    "company-three": "assets/images/logos/verafinlogo.webp", // Example: assets/images/logos/company-three.png
    "company-four": "assets/images/logos/verafinlogo.webp", // Example: assets/images/logos/company-four.png
    "sport-chek": "assets/images/logos/sportchek.webp", // Example: assets/images/logos/sport-chek.png
    //"volunteer-one": "", // Example: assets/images/logos/volunteer-one.png
    "volunteer-two": "assets/images/volunteering/NLBALogo.webp", // Example: assets/images/logos/volunteer-two.png
    "volunteer-three": "assets/images/volunteering/specialolympicsnl.jpg", // Example: assets/images/logos/volunteer-three.png
  },
  volunteerTeamImage: "assets/images/volunteering/ARGreenTeam.jpg", // Example: assets/images/volunteering/team.jpg
  // EDIT CERTIFICATIONS: local certificate picture and permanent credential URL.
  certifications: {
    one: { image: "assets/images/logos/AIBICert.png", url: "https://credentials.databricks.com/10c50a25-887a-4ee0-a0b4-b87e568760d1" },
    two: { image: "assets/images/logos/claudecode.jpg", url: "https://verify.skilljar.com/c/u4urhf2nc6e2" },
  },
  // EDIT PROJECT IMAGES: put local files in assets/images/projects.
  projectImages: {
    "rag": "assets/images/projects/rag-assistant.svg",
    "nba": "assets/images/projects/nba-logo.webp",
    "sensor": "assets/images/projects/sensor.png",
    "portfolio": "assets/images/projects/portfolio-site.png",
    "study": "assets/images/projects/study-planner.jpeg",
    "wind": "assets/images/projects/turbine.png"
},
  // EDIT PROJECT LINKS: add repositories when ready.
  projectLinks: {
    "rag": {
        "github": ""
    },
    "nba": {
        "github": ""
    },
    "sensor": {
        "github": "https://github.com/uriel-chilaka/sesnsor-anomaly-detection"
    },
    "portfolio": {
        "github": "https://github.com/uriel-chilaka/UrielPortfolio"
    },
    "study": {
        "github": "https://github.com/uriel-chilaka/Engineering1020FinalProject"
    }
},
};
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
function safeUrl(value) {
  try {
    const u = new URL(value, location.href);
    return value.trim() && ["https:", "http:"].includes(u.protocol)
      ? u.href
      : "";
  } catch {
    return "";
  }
}
function makeLink(label, url, css = "") {
  const a = document.createElement("a");
  a.textContent = label;
  a.href = url;
  a.className = css;
  if (new URL(url, location.href).origin !== location.origin) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  return a;
}
// Relative asset paths also work when you open index.html directly from your computer.
function safeAssetUrl(value) {
  try {
    if (!value.trim()) return "";
    const url = new URL(value, location.href);
    return ["https:", "http:"].includes(url.protocol) ||
      (location.protocol === "file:" && url.protocol === "file:")
      ? url.href
      : "";
  } catch {
    return "";
  }
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting)
          $$("#navigation a").forEach((a) => {
            if (a.hash === "#" + entry.target.id)
              a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
      });
    },
    { rootMargin: "-15% 0px -55% 0px", threshold: 0 },
  );
  $$("main > section[id]").forEach((s) => observer.observe(s));
}
// The resume button only appears once a resume path is set above.
if (safeAssetUrl(PORTFOLIO.resume))
  $("#resume-slot").replaceChildren(
    makeLink("Resume", safeAssetUrl(PORTFOLIO.resume), "button"),
  );
let toastTimer;
function notify(message) {
  $("#toast").textContent = message;
  $("#toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($("#toast").hidden = true), 3500);
}
if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(PORTFOLIO.email)) {
  const a = document.createElement("a");
  a.href = "mailto:" + PORTFOLIO.email;
  a.textContent = PORTFOLIO.email;
  $("#contact-email").replaceChildren(a);
}
$$("[data-company-logo]").forEach((slot) => {
  const url = safeAssetUrl(
    PORTFOLIO.companyLogos[slot.dataset.companyLogo] || "",
  );
  if (url) {
    const img = document.createElement("img");
    img.alt = "";
    img.addEventListener(
      "load",
      () => {
        slot.replaceChildren(img);
        slot.removeAttribute("aria-label");
      },
      { once: true },
    );
    img.src = url;
    if (img.complete && img.naturalWidth > 0) {
      slot.replaceChildren(img);
      slot.removeAttribute("aria-label");
    }
  }
});
$("#contact-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget,
    button = form.querySelector('button[type="submit"]'),
    label = button.querySelector("span"),
    status = $("#form-status");
  if (button.disabled || !form.reportValidity()) return;
  button.disabled = true;
  label.textContent = "Sending…";
  form.setAttribute("aria-busy", "true");
  status.hidden = false;
  status.setAttribute("role", "status");
  status.textContent = "Sending your message…";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("Submission failed");
    status.textContent = "Thank you! Your message has been sent.";
    form.reset();
  } catch (error) {
    status.setAttribute("role", "alert");
    status.textContent =
      error.name === "AbortError"
        ? "The request timed out. Please try again or email uchilaka@mun.ca."
        : "Your message could not be sent. Please try again or email uchilaka@mun.ca.";
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
    label.textContent = "Send message";
    form.removeAttribute("aria-busy");
  }
});
// Repository icon buttons become links when you add a GitHub URL.
$$("[data-project-links]").forEach((group) => {
  const url = safeUrl(
    PORTFOLIO.projectLinks[group.dataset.projectLinks]?.github || "",
  );
  if (!url) return;
  const button = group.querySelector("button");
  if (!button) return; // Already rendered as a link.
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.className = button.className;
  const title = group.closest(".project")?.querySelector("h3")?.textContent;
  anchor.setAttribute("aria-label", (title || "Project") + " code on GitHub");
  anchor.append(...Array.from(button.childNodes));
  group.replaceChildren(anchor);
});
$$("[data-social]").forEach((button) => {
  const key = button.dataset.social;
  const value = PORTFOLIO[key] || "";
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const url =
    key === "email" ? (validEmail ? "mailto:" + value : "") : safeUrl(value);
  if (!url) return;
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.className = button.className;
  anchor.setAttribute(
    "aria-label",
    key === "email"
      ? "Email Uriel"
      : key === "github"
        ? "Uriel on GitHub"
        : "Uriel on LinkedIn",
  );
  if (key !== "email") {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }
  anchor.append(...Array.from(button.childNodes));
  button.replaceWith(anchor);
});
$("#year").textContent = String(new Date().getFullYear());

// Optional project photos. Missing images stay hidden rather than showing a broken icon.
$$("[data-project-image]").forEach((image) => {
  const url = safeAssetUrl(
    PORTFOLIO.projectImages[image.dataset.projectImage] || "",
  );
  if (!url) return;
  image.addEventListener(
    "load",
    () => {
      image.hidden = false;
      document
        .querySelector(
          `[data-image-placeholder="${image.dataset.projectImage}"]`,
        )
        ?.setAttribute("hidden", "");
    },
    { once: true },
  );
  image.addEventListener(
    "error",
    () => {
      image.hidden = true;
      console.warn("Project image not found:", url);
    },
    { once: true },
  );
  image.src = url;
});

// Large photograph for your first volunteering role.
const teamImage = document.getElementById("volunteer-team-photo");
const teamUrl = safeAssetUrl(PORTFOLIO.volunteerTeamImage || "");
if (teamUrl) {
  teamImage.addEventListener(
    "load",
    () => {
      teamImage.hidden = false;
      document.getElementById("team-photo-placeholder").hidden = true;
    },
    { once: true },
  );
  teamImage.addEventListener(
    "error",
    () => {
      teamImage.hidden = true;
    },
    { once: true },
  );
  teamImage.src = teamUrl;
}

// Certificate pictures keep their placeholders until successfully loaded.
Object.entries(PORTFOLIO.certifications).forEach(([key, certificate]) => {
 const img = document.querySelector(`[data-cert-image="${key}"]`);
 const imageUrl = safeAssetUrl(certificate.image);
 if (img && imageUrl) {
  img.addEventListener("load", () => {
   img.hidden = false;
   document.querySelector(`[data-cert-placeholder="${key}"]`).hidden = true;
  }, {once:true});
  img.src = imageUrl;
 }
 const slot = document.querySelector(`[data-cert-link="${key}"]`);
 const url = safeUrl(certificate.url);
 if (slot && url) slot.replaceWith(makeLink("View credential ↗", url, "credential-slot"));
});
