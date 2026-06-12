const services = {
  exterior: {
    title: "Exterior Hand Wash",
    description: "A paint-safe exterior wash designed to lift road film, grime, and brake dust while preserving gloss and protection.",
    duration: "Estimated duration: 90-120 minutes",
    price: "Starting at $129",
    frequency: "Recommended: every 3-4 weeks",
    steps: ["Pre-rinse and foam soak", "Two-bucket contact wash", "Wheel and tire detail", "Soft towel dry", "Glass clean and spray sealant"],
    benefits: ["Deep gloss without harsh brushes", "Cleaner wheels and trim", "Improved hydrophobic finish", "Safer maintenance between major details"]
  },
  interior: {
    title: "Interior Deep Cleaning",
    description: "A complete cabin reset for daily drivers, family vehicles, commuters, and luxury interiors that need careful attention.",
    duration: "Estimated duration: 2.5-4 hours",
    price: "Starting at $229",
    frequency: "Recommended: every 3-6 months",
    steps: ["Blowout and deep vacuum", "Steam clean touchpoints", "Carpet and mat treatment", "Leather or fabric care", "Interior glass and final inspection"],
    benefits: ["Reduced odors and residue", "Cleaner vents, seams, and controls", "Protected leather and plastics", "More comfortable daily driving"]
  },
  full: {
    title: "Full Detail Package",
    description: "Our flagship mobile detail balances a deep interior clean with a high-gloss exterior finish for a complete vehicle transformation.",
    duration: "Estimated duration: 4.5-6 hours",
    price: "Starting at $389",
    frequency: "Recommended: every 4-6 months",
    steps: ["Interior deep clean", "Exterior foam wash", "Paint decontamination", "Machine-applied sealant", "Tire, trim, glass, and final walkthrough"],
    benefits: ["Complete inside-out reset", "Restored depth and slickness", "Better resale presentation", "Convenient one-appointment service"]
  },
  ceramic: {
    title: "Ceramic Coating",
    description: "A premium protection service that bonds a durable ceramic layer to prepared paint for gloss, slickness, and easier washing.",
    duration: "Estimated duration: 1-2 days",
    price: "Starting at $799",
    frequency: "Recommended: every 1-3 years",
    steps: ["Strip wash and decon", "Clay treatment", "Gloss polish prep", "Panel wipe", "Ceramic application and cure window"],
    benefits: ["Long-lasting UV protection", "Intense gloss and slick feel", "Easier maintenance washing", "Water beading and contaminant resistance"]
  },
  paint: {
    title: "Paint Correction",
    description: "Machine polishing to reduce swirls, haze, oxidation, and light wash marks so paint reflects with sharper clarity.",
    duration: "Estimated duration: 5-10 hours",
    price: "Starting at $499",
    frequency: "Recommended: as needed",
    steps: ["Paint inspection", "Safe wash and decon", "Test spot", "Single or multi-step polishing", "Sealant or coating protection"],
    benefits: ["Reduced swirls and marring", "Sharper reflections", "Improved color depth", "Premium prep for ceramic coating"]
  },
  engine: {
    title: "Engine Bay Cleaning",
    description: "A careful under-hood detail using controlled cleaning, targeted degreasing, and dressed finishes for a clean presentation.",
    duration: "Estimated duration: 60-90 minutes",
    price: "Starting at $95",
    frequency: "Recommended: 1-2 times per year",
    steps: ["Sensitive area protection", "Targeted degreasing", "Soft brush agitation", "Controlled rinse and dry", "Plastic and rubber dressing"],
    benefits: ["Cleaner service presentation", "Reduced grime buildup", "Refreshed plastics and hoses", "Great add-on for sale prep"]
  },
  headlight: {
    title: "Headlight Restoration",
    description: "Clarity restoration for cloudy headlight lenses, finished with protective sealant to slow future oxidation.",
    duration: "Estimated duration: 60-120 minutes",
    price: "Starting at $119",
    frequency: "Recommended: as lenses fade",
    steps: ["Lens cleaning", "Progressive sanding", "Machine polish", "UV sealant application", "Final clarity check"],
    benefits: ["Improved appearance", "Better nighttime visibility", "More modern front-end look", "Lower cost than replacement assemblies"]
  }
};

const navShell = document.querySelector(".nav-shell");
const menuToggle = document.querySelector(".menu-toggle");
const modal = document.querySelector("#serviceModal");
const modalClose = modal.querySelector(".modal-close");
const lightbox = document.querySelector("#lightbox");

menuToggle.addEventListener("click", () => {
  const open = navShell.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a, .nav-actions a").forEach((link) => {
  link.addEventListener("click", () => {
    navShell.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => openService(card.dataset.service));
});

function openService(key) {
  const item = services[key];
  if (!item) return;
  document.querySelector("#modalTitle").textContent = item.title;
  document.querySelector("#modalDescription").textContent = item.description;
  document.querySelector("#modalDuration").textContent = item.duration;
  document.querySelector("#modalPrice").textContent = item.price;
  document.querySelector("#modalFrequency").textContent = item.frequency;
  document.querySelector("#modalSteps").innerHTML = item.steps.map((step) => `<li>${step}</li>`).join("");
  document.querySelector("#modalBenefits").innerHTML = item.benefits.map((benefit) => `<li>${benefit}</li>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((filter) => filter.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    document.querySelectorAll(".gallery-item").forEach((item) => {
      item.classList.toggle("hidden", selected !== "all" && item.dataset.category !== selected);
    });
  });
});

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    lightbox.querySelector("img").src = img.src;
    lightbox.querySelector("img").alt = img.alt;
    lightbox.querySelector("figcaption").textContent = item.dataset.title;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

lightbox.querySelector(".modal-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    closeLightbox();
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

document.querySelector(".quote-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  form.querySelector(".form-message").textContent = "Thanks. GlossDrive will contact you shortly to confirm details and availability.";
  form.reset();
});
