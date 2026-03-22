
const WHATSAPP_NUMBER = "351910346159";
const DEFAULT_INTRO = "Olá, quero entender melhor meu projeto com a Global Travel.";

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const burger = document.querySelector("[data-menu-toggle]");
  const mobileLinks = document.querySelectorAll(".mobile-menu a");
  const reveals = document.querySelectorAll(".reveal");
  const faqs = document.querySelectorAll(".faq-item");
  const forms = document.querySelectorAll(".js-whatsapp-form");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };

  if (burger) {
    burger.addEventListener("click", () => {
      document.body.classList.toggle("menu-open");
    });
  }

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => document.body.classList.remove("menu-open"));
  });

  onScroll();
  window.addEventListener("scroll", onScroll);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.15});
    reveals.forEach(item => observer.observe(item));
  } else {
    reveals.forEach(item => item.classList.add("visible"));
  }

  faqs.forEach(item => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      item.classList.toggle("open");
    });
  });

  forms.forEach(form => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      const fields = Array.from(form.querySelectorAll("input, select, textarea"))
        .filter(field => field.name && field.value.trim() !== "");
      const intro = form.dataset.intro || DEFAULT_INTRO;
      const lines = [intro, ""];
      fields.forEach(field => {
        const label = field.dataset.label || field.getAttribute("aria-label") || field.name;
        lines.push(`${label}: ${field.value.trim()}`);
      });
      const message = encodeURIComponent(lines.join("\n"));
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
      if (status) {
        status.textContent = "Abrindo o WhatsApp com sua mensagem pronta.";
        status.className = "form-status visible success";
      }
      window.open(url, "_blank", "noopener");
    });
  });
});
