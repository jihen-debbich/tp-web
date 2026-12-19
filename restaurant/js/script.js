document.addEventListener("DOMContentLoaded", () => {
  // 1. Menu Hamburger responsive
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const mainNav = document.getElementById("main-nav");

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Fermer le menu mobile après clic sur un lien
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });

  // 2. Filtrage interactif de la carte des pâtes
  const filterBtns = document.querySelectorAll(".filter-btn");
  const dishCards = document.querySelectorAll(".dish-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.filter;
      dishCards.forEach((card) => {
        if (category === "all" || card.dataset.category === category) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 3. Validation du formulaire de réservation
  const resForm = document.getElementById("reservation-form");
  const resDateInput = document.getElementById("res-date");
  const confirmationEl = document.getElementById("res-confirmation");

  // Date minimale = aujourd'hui
  const todayStr = new Date().toISOString().split("T")[0];
  resDateInput.setAttribute("min", todayStr);
  resDateInput.value = todayStr;

  resForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    const nom = document.getElementById("res-nom").value.trim();
    const date = resDateInput.value;
    const personnes = parseInt(document.getElementById("res-personnes").value, 10);

    document.getElementById("err-res-nom").textContent = "";
    document.getElementById("err-res-date").textContent = "";
    document.getElementById("err-res-personnes").textContent = "";
    confirmationEl.textContent = "";

    if (nom.length < 2) {
      document.getElementById("err-res-nom").textContent = "Veuillez indiquer votre nom complet.";
      isValid = false;
    }

    if (!date || date < todayStr) {
      document.getElementById("err-res-date").textContent = "Veuillez choisir une date valide à partir d'aujourd'hui.";
      isValid = false;
    }

    if (isNaN(personnes) || personnes < 1 || personnes > 15) {
      document.getElementById("err-res-personnes").textContent = "Nombre de couverts compris entre 1 et 15.";
      isValid = false;
    }

    if (isValid) {
      confirmationEl.textContent = `Table réservée pour ${personnes} personne(s) au nom de ${nom} le ${date}. À très vite chez Rosso Pasta !`;
      resForm.reset();
      resDateInput.value = todayStr;
      document.getElementById("res-personnes").value = "2";
    }
  });
});
