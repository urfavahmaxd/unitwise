// List of common appliances with their usual power in watts
const appliances = [
  { name: "Ceiling Fan", watts: 75, category: "Cooling", icon: "🌀" },
  { name: "Pedestal Fan", watts: 60, category: "Cooling", icon: "💨" },
  { name: "Air Cooler", watts: 200, category: "Cooling", icon: "🧊" },
  { name: "Inverter AC (1.5 Ton)", watts: 1200, category: "Cooling", icon: "❄️" },
  { name: "Non Inverter AC (1.5 Ton)", watts: 1800, category: "Cooling", icon: "🥶" },
  { name: "LED Bulb", watts: 12, category: "Lighting", icon: "💡" },
  { name: "Tube Light", watts: 40, category: "Lighting", icon: "🔦" },
  { name: "Energy Saver", watts: 25, category: "Lighting", icon: "🕯️" },
  { name: "Refrigerator", watts: 200, category: "Kitchen", icon: "🧃" },
  { name: "Microwave Oven", watts: 1200, category: "Kitchen", icon: "🍲" },
  { name: "Electric Kettle", watts: 1500, category: "Kitchen", icon: "☕" },
  { name: "Juicer Blender", watts: 400, category: "Kitchen", icon: "🥤" },
  { name: "LED TV (32 inch)", watts: 60, category: "Electronics", icon: "📺" },
  { name: "Laptop", watts: 65, category: "Electronics", icon: "💻" },
  { name: "Desktop Computer", watts: 250, category: "Electronics", icon: "🖥️" },
  { name: "WiFi Router", watts: 12, category: "Electronics", icon: "📶" },
  { name: "Phone Charger", watts: 10, category: "Electronics", icon: "🔌" },
  { name: "Iron", watts: 1000, category: "Other", icon: "👔" },
  { name: "Washing Machine", watts: 500, category: "Other", icon: "🧺" },
  { name: "Water Motor (1 HP)", watts: 750, category: "Other", icon: "🚰" }
];

// Sample slab rates (rupees per unit). These are only for demo purposes.
const slabs = [
  { upto: 100, rate: 10 },
  { upto: 200, rate: 13 },
  { upto: 300, rate: 22 },
  { upto: 400, rate: 27 },
  { upto: 99999, rate: 32 }
];

const GST = 0.18; // 18 percent tax added on top of the energy cost

// Returns the per unit rate according to total units
function getRate(units) {
  for (let i = 0; i < slabs.length; i++) {
    if (units <= slabs[i].upto) {
      return slabs[i].rate;
    }
  }
}

// Works out the full estimated bill for given units
function calculateBill(units) {
  let energyCost = units * getRate(units);
  let tax = energyCost * GST;
  return Math.round(energyCost + tax);
}
