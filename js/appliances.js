// Appliance library: search and category filter

const grid = document.getElementById("applianceGrid");
const searchBox = document.getElementById("searchBox");
const catButtons = document.querySelectorAll(".cat-btn");

let currentCategory = "All";

function showAppliances() {
  let searchText = searchBox.value.toLowerCase();
  grid.innerHTML = "";
  let count = 0;

  for (let i = 0; i < appliances.length; i++) {
    let item = appliances[i];

    let matchesSearch = item.name.toLowerCase().includes(searchText);
    let matchesCategory = currentCategory === "All" || item.category === currentCategory;

    if (matchesSearch && matchesCategory) {
      count++;
      grid.innerHTML +=
        '<div class="appliance-card">' +
        '<div class="icon">' + item.icon + "</div>" +
        "<h3>" + item.name + "</h3>" +
        '<div class="watts">' + item.watts + " W</div>" +
        '<span class="tag">' + item.category + "</span>" +
        "</div>";
    }
  }

  if (count === 0) {
    grid.innerHTML = '<p class="empty" style="width:100%">No appliance found. Try another name.</p>';
  }

  document.getElementById("resultCount").textContent = "Showing " + count + " appliances";
}

// Search while typing
searchBox.addEventListener("input", showAppliances);

// Category buttons
for (let i = 0; i < catButtons.length; i++) {
  catButtons[i].addEventListener("click", function () {
    // remove active class from all buttons
    for (let j = 0; j < catButtons.length; j++) {
      catButtons[j].classList.remove("active");
    }
    this.classList.add("active");
    currentCategory = this.dataset.category;
    showAppliances();
  });
}

showAppliances();
