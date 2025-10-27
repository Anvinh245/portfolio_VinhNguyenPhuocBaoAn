document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const themeToggle = document.getElementById("theme-toggle");
  const sections = document.querySelectorAll(".fade-in");
  const form = document.getElementById("contact-form");

  // Toggle menu mobile
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Toggle dark mode
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.classList.toggle("bx-sun");
  });

  // Scroll animation
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.2 });
  sections.forEach(sec => observer.observe(sec));

  // Contact form giả lập gửi
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Cảm ơn bạn đã liên hệ! Mình sẽ phản hồi sớm nhất có thể 🙌");
    form.reset();
  });
});
