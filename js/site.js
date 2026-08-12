const menuButton = document.querySelector("[data-menu-button]");
const menu = document.querySelector("[data-menu]");

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  menu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menu.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

const revealItems = document.querySelectorAll(".reveal, .reveal-section, .reveal-card");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -60px 0px" });

  revealItems.forEach((item, index) => {
    if (item.classList.contains("reveal-card")) {
      item.style.setProperty("--delay", `${Math.min(index * 35, 210)}ms`);
    }
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const bookingForm = document.querySelector("[data-booking-form]");
const whatsappNumber = "";

function formatDate(value) {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(bookingForm);
    const firstName = String(data.get("firstName") || "").trim();
    const lastName = String(data.get("lastName") || "").trim();
    const service = String(data.get("service") || "").trim();
    const date = formatDate(String(data.get("date") || ""));
    const time = String(data.get("time") || "").trim();
    const professional = String(data.get("professional") || "").trim();
    const unit = String(data.get("unit") || "").trim();

    const message = [
      "Olá, Meia Hora! Gostaria de solicitar um horário de atendimento.",
      "",
      `Serviço: ${service}`,
      `Data: ${date}`,
      `Horário: ${time}`,
      `Nome e sobrenome: ${firstName} ${lastName}`,
      `Profissional de preferência: ${professional}`,
      `Unidade de preferência: ${unit}`,
      "",
      "Podem confirmar a disponibilidade da unidade e do profissional, por favor?"
    ].join("\n");

    alert("Solicitação demonstrativa registrada. O telefone real foi removido da versão pública.");
  });
}
