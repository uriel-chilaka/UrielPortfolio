// Page behaviour only. All content, links, and image paths live in index.html.

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

// Highlight the nav link for the section currently on screen.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        $$("#navigation a").forEach((a) => {
          if (a.hash === "#" + entry.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-15% 0px -55% 0px", threshold: 0 },
  );
  $$("main > section[id]").forEach((section) => observer.observe(section));
}

// Contact form: send to Formspree without leaving the page.
$("#contact-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const label = button.querySelector("span");
  const status = $("#form-status");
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

// Keep the footer year current.
$("#year").textContent = String(new Date().getFullYear());
