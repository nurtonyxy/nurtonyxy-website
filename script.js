const revealElements = document.querySelectorAll(".reveal");
const interactiveCards = document.querySelectorAll(".lift-card");

const activateReveal = () => {
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("active"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("active");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 70, 260)}ms`;
    observer.observe(element);
  });
};

const wireNavState = () => {
  const nav = document.querySelector(".site-nav");
  if (!nav) return;

  const updateState = () => {
    const state = window.scrollY > 34 ? "solid" : "hero";
    nav.setAttribute("data-nav-state", state);
  };

  updateState();
  window.addEventListener("scroll", updateState, { passive: true });
};

const wireCardLift = () => {
  if (!interactiveCards.length) return;

  interactiveCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const midX = bounds.width / 2;
      const midY = bounds.height / 2;
      const rotateX = ((midY - y) / bounds.height) * 5.4;
      const rotateY = ((x - midX) / bounds.width) * 6.2;

      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    const clearState = () => {
      card.style.transform = "";
      card.style.setProperty("--mx", "50%");
      card.style.setProperty("--my", "50%");
    };

    card.addEventListener("pointerleave", clearState);
    card.addEventListener("pointercancel", clearState);
  });
};

const updateYear = () => {
  const yearElement = document.getElementById("year");
  if (!yearElement) return;
  yearElement.textContent = new Date().getFullYear().toString();
};

activateReveal();
wireNavState();
wireCardLift();
updateYear();
