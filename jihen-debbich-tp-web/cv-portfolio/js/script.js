document.addEventListener("DOMContentLoaded", () => {
  // 1. Mode sombre 
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio_theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "Mode Clair";
  }

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeBtn.textContent = isDark ? "Mode Clair" : "Mode Sombre";
    localStorage.setItem("portfolio_theme", isDark ? "dark" : "light");
  });

  // 2. Animation des barres de compétences au défilement
  const progressBars = document.querySelectorAll(".progress-fill");
  const animateSkills = () => {
    progressBars.forEach((bar) => {
      const rect = bar.getBoundingClientRect();
      if (rect.top < window.innerHeight - 40) {
        bar.style.width = bar.dataset.width;
      }
    });
  };
  animateSkills();
  window.addEventListener("scroll", animateSkills);

  // 3. Bouton Retour en haut
  const backToTopBtn = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 4. Validation du formulaire de contact côté client
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const nom = document.getElementById("nom");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    document.getElementById("err-nom").textContent = "";
    document.getElementById("err-email").textContent = "";
    document.getElementById("err-message").textContent = "";
    feedback.textContent = "";

    if (nom.value.trim().length < 2) {
      document.getElementById("err-nom").textContent = "Veuillez saisir un nom valide (au moins 2 caractères).";
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      document.getElementById("err-email").textContent = "Veuillez entrer une adresse e-mail valide.";
      valid = false;
    }

    if (message.value.trim().length < 10) {
      document.getElementById("err-message").textContent = "Votre message doit contenir au moins 10 caractères.";
      valid = false;
    }

    if (valid) {
      feedback.style.color = "#1B6B3A";
      feedback.textContent = `Merci ${nom.value.trim()} ! Votre message a bien été envoyé à Jihen Debbiche.`;
      form.reset();
    }
  });
});
