// Unit calculator page

const form = document.getElementById("applianceForm");
const select = document.getElementById("applianceSelect");
const wattsInput = document.getElementById("watts");
const qtyInput = document.getElementById("qty");
const hoursInput = document.getElementById("hours");
const table = document.getElementById("applianceTable");

// Load the saved list, or start with an empty list
let myList = JSON.parse(localStorage.getItem("unitwiseList")) || [];

// 1. Fill the dropdown with appliances from data.js
for (let i = 0; i < appliances.length; i++) {
  let option = document.createElement("option");
  option.value = i;
  option.textContent = appliances[i].icon + " " + appliances[i].name;
  select.appendChild(option);
}

// Put the watts of the selected appliance in the watts box
function fillWatts() {
  wattsInput.value = appliances[select.value].watts;
}

select.addEventListener("change", fillWatts);
fillWatts();

// 2. Monthly units for one item in the list
function getUnits(item) {
  return (item.watts * item.qty * item.hours * 30) / 1000;
}

// 3. Check the form and add the appliance
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  let watts = Number(wattsInput.value);
  let qty = Number(qtyInput.value);
  let hours = Number(hoursInput.value);
  let isValid = true;

  // clear old errors
  document.getElementById("wattsError").textContent = "";
  document.getElementById("qtyError").textContent = "";
  document.getElementById("hoursError").textContent = "";

  if (watts <= 0) {
    document.getElementById("wattsError").textContent = "Enter watts greater than 0";
    isValid = false;
  }
  if (qty < 1 || !Number.isInteger(qty)) {
    document.getElementById("qtyError").textContent = "Enter at least 1";
    isValid = false;
  }
  if (hours < 0.5 || hours > 24) {
    document.getElementById("hoursError").textContent = "Hours must be 0.5 to 24";
    isValid = false;
  }

  if (isValid) {
    let item = {
      name: appliances[select.value].name,
      watts: watts,
      qty: qty,
      hours: hours
    };
    myList.push(item);
    saveAndShow();
  }
});

// 4. Remove one appliance from the list
function removeItem(index) {
  myList.splice(index, 1);
  saveAndShow();
}

// Clear the whole list
document.getElementById("clearBtn").addEventListener("click", function () {
  if (myList.length > 0 && confirm("Remove all appliances?")) {
    myList = [];
    saveAndShow();
  }
});

function saveAndShow() {
  localStorage.setItem("unitwiseList", JSON.stringify(myList));
  showList();
}

// 5. Show the table, totals, meter and warning
function showList() {
  table.innerHTML = "";
  let totalUnits = 0;
  let biggestIndex = -1;
  let biggestUnits = 0;

  if (myList.length === 0) {
    table.innerHTML = '<tr><td colspan="5" class="empty">No appliances added yet.</td></tr>';
  }

  for (let i = 0; i < myList.length; i++) {
    let units = getUnits(myList[i]);
    totalUnits = totalUnits + units;

    // remember which appliance uses the most units
    if (units > biggestUnits) {
      biggestUnits = units;
      biggestIndex = i;
    }

    table.innerHTML +=
      "<tr>" +
      "<td>" + myList[i].name + "</td>" +
      "<td>" + myList[i].qty + "</td>" +
      "<td>" + myList[i].hours + "</td>" +
      "<td>" + units.toFixed(1) + "</td>" +
      '<td><button class="btn btn-danger btn-small" onclick="removeItem(' + i + ')">Remove</button></td>' +
      "</tr>";
  }

  totalUnits = Math.round(totalUnits);
  document.getElementById("totalUnits").textContent = totalUnits;
  document.getElementById("totalBill").textContent = "Rs " + calculateBill(totalUnits);

  // meter: 300 units = full bar
  let percent = (totalUnits / 300) * 100;
  if (percent > 100) {
    percent = 100;
  }
  const meterFill = document.getElementById("meterFill");
  meterFill.style.width = percent + "%";

  // status message according to the units
  const status = document.getElementById("status");
  if (myList.length === 0) {
    status.className = "status safe";
    status.textContent = "Add appliances to see your status.";
    meterFill.style.background = "var(--green)";
  } else if (totalUnits <= 180) {
    status.className = "status safe";
    status.textContent = "✅ Safe! You are well under the 200 unit limit.";
    meterFill.style.background = "var(--green)";
  } else if (totalUnits <= 200) {
    status.className = "status close";
    status.textContent = "⚠️ Careful! You are very close to 200 units.";
    meterFill.style.background = "var(--yellow)";
  } else {
    status.className = "status danger";
    status.textContent = "🚨 You are " + (totalUnits - 200) + " units above the 200 unit limit.";
    meterFill.style.background = "var(--red)";
  }

  // saving tip: what happens if the biggest appliance runs 1 hour less
  const tip = document.getElementById("savingTip");
  if (biggestIndex >= 0 && totalUnits > 180) {
    let item = myList[biggestIndex];
    let saved = (item.watts * item.qty * 30) / 1000;
    tip.textContent = "💡 Tip: Running your " + item.name + " one hour less per day saves about " + saved.toFixed(0) + " units a month.";
  } else {
    tip.textContent = "";
  }
}

showList();
