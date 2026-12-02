// Quick estimate box on the home page

const fansInput = document.getElementById("fans");
const lightsInput = document.getElementById("lights");
const acInput = document.getElementById("acHours");

function updateQuickEstimate() {
  // Number() changes text to number, || 0 is used if the box is empty
  let fans = Number(fansInput.value) || 0;
  let lights = Number(lightsInput.value) || 0;
  let acHours = Number(acInput.value) || 0;

  // units = watts x hours x 30 days / 1000
  let fanUnits = (fans * 75 * 12 * 30) / 1000;
  let lightUnits = (lights * 12 * 8 * 30) / 1000;
  let acUnits = (acHours * 1500 * 30) / 1000;

  let total = Math.round(fanUnits + lightUnits + acUnits);

  document.getElementById("quickUnits").textContent = total;
  document.getElementById("quickBill").textContent = "Approx bill: Rs " + calculateBill(total);
}

// Update the result whenever the user types
fansInput.addEventListener("input", updateQuickEstimate);
lightsInput.addEventListener("input", updateQuickEstimate);
acInput.addEventListener("input", updateQuickEstimate);

updateQuickEstimate();
