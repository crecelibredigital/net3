document.addEventListener("DOMContentLoaded", () => {
  const panels = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    panels.forEach((panel) => panel.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -7% 0px",
    }
  );

  panels.forEach((panel, index) => {
    if (index === 0) {
      panel.classList.add("is-visible");
    } else {
      observer.observe(panel);
    }
  });
});
