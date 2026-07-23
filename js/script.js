// Keep the copyright year current without requiring manual edits.
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal sections as they enter the viewport for a subtle scroll interaction.
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealElements.forEach((element) => revealObserver.observe(element));

// Close the mobile menu after selecting an anchor, keeping navigation compact on small screens.
document.querySelectorAll(".navbar-collapse .nav-link, .navbar-collapse .btn").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.querySelector(".navbar-collapse.show");
    if (menu) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
