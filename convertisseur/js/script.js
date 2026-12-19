document.addEventListener("DOMContentLoaded", () => {
  const unitsData = {
    devises: {
      TND: { label: "Dinar Tunisien (TND)", rate: 1 },
      EUR: { label: "Euro (EUR)", rate: 0.298 },
      USD: { label: "Dollar US (USD)", rate: 0.322 },
      GBP: { label: "Livre Sterling (GBP)", rate: 0.254 }
    },
    longueur: {
      m: { label: "Mètre (m)", rate: 1 },
      km: { label: "Kilomètre (km)", rate: 0.001 },
      cm: { label: "Centimètre (cm)", rate: 100 },
      mile: { label: "Mile (mi)", rate: 0.000621371 }
    },
    masse: {
      kg: { label: "Kilogramme (kg)", rate: 1 },
      g: { label: "Gramme (g)", rate: 1000 },
      lb: { label: "Livre (lb)", rate: 2.20462 },
      oz: { label: "Once (oz)", rate: 35.274 }
    },
    temperature: {
      C: { label: "Celsius (°C)" },
      F: { label: "Fahrenheit (°F)" },
      K: { label: "Kelvin (K)" }
    }
  };

  const categorySelect = document.getElementById("category-select");
  const amountInput = document.getElementById("amount-input");
  const fromUnit = document.getElementById("from-unit");
  const toUnit = document.getElementById("to-unit");
  const swapBtn = document.getElementById("swap-btn");
  const resultOutput = document.getElementById("result-output");
  const errorMsg = document.getElementById("conv-error");

  const populateUnits = () => {
    const category = categorySelect.value;
    const entries = Object.entries(unitsData[category]);

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    entries.forEach(([key, info]) => {
      const opt1 = new Option(info.label, key);
      const opt2 = new Option(info.label, key);
      fromUnit.add(opt1);
      toUnit.add(opt2);
    });

    if (entries.length > 1) {
      toUnit.selectedIndex = 1;
    }
    computeConversion();
  };

  const convertTemperature = (val, from, to) => {
    let celsius;
    if (from === "C") celsius = val;
    else if (from === "F") celsius = (val - 32) * (5 / 9);
    else celsius = val - 273.15;

    if (to === "C") return celsius;
    if (to === "F") return celsius * (9 / 5) + 32;
    return celsius + 273.15;
  };

  const computeConversion = () => {
    const raw = amountInput.value.trim();
    const val = parseFloat(raw);

    if (raw === "" || isNaN(val)) {
      errorMsg.textContent = "Veuillez saisir une valeur numérique valide.";
      resultOutput.textContent = "—";
      return;
    }

    errorMsg.textContent = "";
    const category = categorySelect.value;
    const from = fromUnit.value;
    const to = toUnit.value;

    let result;
    if (category === "temperature") {
      result = convertTemperature(val, from, to);
    } else {
      const baseValue = val / unitsData[category][from].rate;
      result = baseValue * unitsData[category][to].rate;
    }

    const formatted = Number(result.toFixed(4)).toLocaleString("fr-FR", {
      maximumFractionDigits: 4
    });
    resultOutput.textContent = `${val} ${from} = ${formatted} ${to}`;
  };

  categorySelect.addEventListener("change", populateUnits);
  amountInput.addEventListener("input", computeConversion);
  fromUnit.addEventListener("change", computeConversion);
  toUnit.addEventListener("change", computeConversion);

  swapBtn.addEventListener("click", () => {
    const temp = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = temp;
    computeConversion();
  });

  populateUnits();
});
