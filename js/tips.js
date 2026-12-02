// Tips slider, bill guide accordion and UPS calculator

// ---------- 1. Tips slider ----------
const tips = [
  { icon: "❄️", title: "Set the AC at 26°C", text: "Every degree lower makes the AC work harder. Keeping it at 26°C with a fan on feels just as cool and saves a lot of units." },
  { icon: "💡", title: "Switch to LED bulbs", text: "An LED bulb gives the same light as an old energy saver while using about half the power." },
  { icon: "🧊", title: "Do not overload the fridge door", text: "Opening the fridge again and again lets cold air out. Keep it closed and leave some space behind it for air." },
  { icon: "🔌", title: "Unplug chargers", text: "Chargers and TVs on standby keep pulling a little power all day. Switch them off from the plug." },
  { icon: "👔", title: "Iron clothes together", text: "The iron takes the most power while heating up. Iron all clothes in one go instead of every morning." },
  { icon: "🚰", title: "Run the water motor less", text: "Fill the tank once in the morning instead of turning the motor on many times a day." },
  { icon: "🌀", title: "Clean fan blades", text: "Dusty blades make the fan motor work harder. Clean them once a month." }
];

let tipIndex = 0;

function showTip() {
  document.getElementById("tipIcon").textContent = tips[tipIndex].icon;
  document.getElementById("tipTitle").textContent = tips[tipIndex].title;
  document.getElementById("tipText").textContent = tips[tipIndex].text;
  document.getElementById("tipCounter").textContent = (tipIndex + 1) + " / " + tips.length;
}

document.getElementById("nextBtn").addEventListener("click", function () {
  tipIndex++;
  if (tipIndex >= tips.length) {
    tipIndex = 0; // go back to the first tip
  }
  showTip();
});

document.getElementById("prevBtn").addEventListener("click", function () {
  tipIndex--;
  if (tipIndex < 0) {
    tipIndex = tips.length - 1; // go to the last tip
  }
  showTip();
});

showTip();

// ---------- 2. Bill guide accordion ----------
const heads = document.querySelectorAll(".acc-head");

for (let i = 0; i < heads.length; i++) {
  heads[i].addEventListener("click", function () {
    this.parentElement.classList.toggle("open");
  });
}

// ---------- 3. UPS backup calculator ----------
document.getElementById("upsForm").addEventListener("submit", function (event) {
  event.preventDefault();

  let ah = Number(document.getElementById("batteryAh").value);
  let count = Number(document.getElementById("batteryCount").value);
  let load = Number(document.getElementById("load").value);
  let error = document.getElementById("loadError");

  if (load <= 0) {
    error.textContent = "Please enter the load in watts";
    return;
  }
  error.textContent = "";

  // backup hours = (Ah x 12 volts x batteries x 80% efficiency) / load
  let hours = (ah * 12 * count * 0.8) / load;
  let fullHours = Math.floor(hours);
  let minutes = Math.round((hours - fullHours) * 60);

  document.getElementById("backupTime").textContent = fullHours + " hr " + minutes + " min";
  document.getElementById("upsResult").style.display = "block";
});
