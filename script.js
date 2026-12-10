(() => {
  const loader = document.getElementById("loader");
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-nav");
  const backToTop = document.querySelector(".back-to-top");
  const toast = document.getElementById("toast");
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  const hideLoader = () => {
    document.body.classList.remove("loading");
    loader.classList.add("is-hidden");
  };
  document.body.classList.add("loading");
  window.addEventListener("load", hideLoader, { once: true });
  window.setTimeout(hideLoader, 2200);

  document.getElementById("year").textContent = new Date().getFullYear();

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const updateScrollUI = () => {
    const scrolled = window.scrollY > 24;
    header.classList.toggle("scrolled", scrolled);
    backToTop.classList.toggle("visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal, .skill-card").forEach((element) => revealObserver.observe(element));

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = navigation.querySelectorAll("a[href^='#']");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));

  let toastTimer;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3400);
  };

  document.querySelectorAll(".placeholder-action").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.dataset.title || "This item";
      showToast(`${item}: add the real document or project link when available.`);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const subject = String(data.get("subject")).trim();
    const message = String(data.get("message")).trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    formStatus.textContent = "Your email app should open with the message ready to send.";
    window.location.href = `mailto:raffikkadhar2021@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    document.body.classList.add("cursor-active");
    let pointerX = 0;
    let pointerY = 0;
    let ringX = 0;
    let ringY = 0;

    window.addEventListener("pointermove", (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      dot.style.transform = `translate(${pointerX - 2.5}px, ${pointerY - 2.5}px)`;
    }, { passive: true });

    const animateRing = () => {
      ringX += (pointerX - ringX) * 0.17;
      ringY += (pointerY - ringY) * 0.17;
      ring.style.transform = `translate(${ringX - 14}px, ${ringY - 14}px)`;
      window.requestAnimationFrame(animateRing);
    };
    animateRing();

    document.querySelectorAll("a, button").forEach((element) => {
      element.addEventListener("pointerenter", () => ring.classList.add("is-hover"));
      element.addEventListener("pointerleave", () => ring.classList.remove("is-hover"));
    });
  }
})();
