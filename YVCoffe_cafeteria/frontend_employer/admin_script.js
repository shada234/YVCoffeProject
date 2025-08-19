// Run code after DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  setDefaultDateRange();   // Set default date range to today
  refreshDashboard();      // Load dashboard data

  // Date filter button event
  document.getElementById("filterButton").addEventListener("click", () => {
    refreshDashboard();
  });
});

// ===== Base settings =====
const baseColor = [244, 100, 100]; // Base RGB color for charts

// ===== Default: set date range to today =====
function setDefaultDateRange() {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('fromDate').value = today;
  document.getElementById('toDate').value = today;
}

// ===== Get shaded color depending on value intensity =====
function getShadedColor(value, max) {
  const ratio = value / max;
  const alpha = 0.3 + (ratio * 0.5); // Transparency based on ratio
  return `rgba(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]}, ${alpha.toFixed(2)})`;
}

// ===== Global chart instances =====
let stationChart, categoryChart, productChart, hourlyChart;

// ===== Main function: refresh dashboard with selected date range =====
async function refreshDashboard() {
  const data = await fetchOrdersWithDateRange();
  drawStationChart(data);
  drawCategoryChart(data);
  drawTopProductsChart(data);
  updateSummaryCards(data);
  drawHourlyChart(data);
}

// ===== Fetch orders from backend by date range =====
const API_BASE = "http://127.0.0.1:3000";

async function fetchOrdersWithDateRange() {
  const from = document.getElementById("fromDate").value;
  const to   = document.getElementById("toDate").value;

  try {
    const query = new URLSearchParams();
    if (from) query.append("from", from);
    if (to)   query.append("to", to);

    const url = `${API_BASE}/api/orders${query.toString() ? '?' + query.toString() : ''}`;
    const res = await fetch(url, {
      method: "GET",
      credentials: "include" // Include cookies in request
    });
    const data = await res.json();
    return Array.isArray(data) ? data : [];

  } catch (err) {
    console.error("❌ Error fetching data:", err);
    return [];
  }
}

// ===== Draw chart: Orders by station =====
function drawStationChart(orders) {
  if (stationChart) stationChart.destroy();

  const stationMap = {
    cafeteria_dairy: "קפטריה חלבית",
    cafeteria_meat: "קפטריה בשרית",
    service_bar: "בר שירות",
    coffee_bar: "בר קפה",
    snack_shop: "חנות חטיפים"
  };

  const stationCounts = {};
  orders.forEach(order => {
    const label = stationMap[order.station?.trim()] || "לא ידוע";
    stationCounts[label] = (stationCounts[label] || 0) + 1;
  });

  const labels = [];
  const data = [];
  for (const [label, count] of Object.entries(stationCounts)) {
    if (label !== "לא ידוע") {
      labels.push(label);
      data.push(count);
    }
  }

  const max = Math.max(...data, 1);
  const colors = data.map(val => getShadedColor(val, max));

  const ctx = document.getElementById("cafeteriaChart").getContext("2d");
  stationChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{ label: "מספר הזמנות", data, backgroundColor: colors }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, title: { display: true, text: 'הזמנות' } },
        x: { title: { display: true, text: 'תחנה' } }
      }
    }
  });
}

// ===== Draw chart: Orders by category =====
function drawCategoryChart(orders) {
  if (categoryChart) categoryChart.destroy();

  const categories = {
    'פיצות': 0,
    'שתייה חמה': 0,
    'סנדוויצ׳ים': 0,
    'חטיפים': 0,
    'שוקולדים': 0
  };

  orders.forEach(order => {
    order.items.forEach(item => {
      const name = item.name;
      const qty = item.quantity || 1;

      if (name.includes("פיצה")) categories['פיצות'] += qty;
      else if (name.includes("קפה") || name.includes("תה") || name.includes("הפוך")) categories['שתייה חמה'] += qty;
      else if (name.includes("סנדוויץ") || name.includes("טוסט")) categories['סנדוויצ׳ים'] += qty;
      else if (name.includes("חטיף")) categories['חטיפים'] += qty;
      else if (name.includes("שוקולד")) categories['שוקולדים'] += qty;
    });
  });

  const labels = Object.keys(categories);
  const data = Object.values(categories);
  const max = Math.max(...data, 1);
  const colors = data.map(val => getShadedColor(val, max));

  const ctx = document.getElementById("categoryChart").getContext("2d");
  categoryChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{ label: "כמות קניות", data, backgroundColor: colors }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, title: { display: true, text: 'קניות' } },
        x: { title: { display: true, text: 'קטגוריה' } }
      }
    }
  });
}

// ===== Draw chart: Top 5 products =====
function drawTopProductsChart(orders) {
  if (productChart) productChart.destroy();

  const productCount = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      const name = item.name;
      const qty = item.quantity || 1;
      productCount[name] = (productCount[name] || 0) + qty;
    });
  });

  const sorted = Object.entries(productCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const labels = sorted.map(([name]) => name);
  const data = sorted.map(([, qty]) => qty);
  const max = Math.max(...data, 1);
  const colors = data.map(val => getShadedColor(val, max));

  const ctx = document.getElementById("productChart").getContext("2d");
  productChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{ label: "כמות מכירות", data, backgroundColor: colors }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, title: { display: true, text: 'מכירות' } },
        x: { title: { display: true, text: 'מוצרים' } }
      }
    }
  });
}

// ===== Update top summary cards (orders, delivered, income) =====
function updateSummaryCards(orders) {
  let totalOrders = orders.length;
  let totalDelivered = 0;
  let totalCanceled = 0;
  let totalIncome = 0;

  orders.forEach(order => {
    if (order.status === 'נמסר') totalDelivered++;
    if (order.status === 'בוטל') totalCanceled++;
    order.items.forEach(item => {
      totalIncome += (item.price || 0) * (item.quantity || 1);
    });
  });

  document.getElementById('totalOrders').innerText = totalOrders;
  document.getElementById('totalDelivered').innerText = totalDelivered;
  document.getElementById('totalIncome').innerText = `₪${totalIncome.toLocaleString()}`;
  document.getElementById('totalOrdersChange').innerText = '';
  document.getElementById('totalDeliveredChange').innerText = '';
  document.getElementById('totalIncomeChange').innerText = '';
}

// ===== Draw chart: Orders distribution by hours =====
function drawHourlyChart(orders) {
  if (hourlyChart) hourlyChart.destroy();

  const hourlyData = Array(13).fill(0); // Hours 08:00 to 20:00
  const labels = [];

  for (let h = 8; h <= 20; h++) {
    labels.push(`${String(h).padStart(2, '0')}:00`);
  }

  orders.forEach(order => {
    // Prefer pickupTime if valid, else use createdAt
    let rawDate = order.createdAt;

    if (order.pickupTime && /^\d{2}:\d{2}$/.test(order.pickupTime)) {
      const datePart = new Date(order.createdAt).toISOString().split('T')[0];
      rawDate = `${datePart}T${order.pickupTime}:00`;
    }

    const date = new Date(rawDate);
    const hour = !isNaN(date.getTime()) ? date.getHours() : null;

    if (hour !== null && hour >= 8 && hour <= 20) {
      hourlyData[hour - 8]++;
    }
  });

  const max = Math.max(...hourlyData, 1);
  const colors = hourlyData.map(val => getShadedColor(val, max));

  const ctx = document.getElementById("hourlyChart").getContext("2d");
  hourlyChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "הזמנות",
        data: hourlyData,
        backgroundColor: colors
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, title: { display: true, text: 'הזמנות' } },
        x: { title: { display: true, text: 'שעה' } }
      }
    }
  });
}
