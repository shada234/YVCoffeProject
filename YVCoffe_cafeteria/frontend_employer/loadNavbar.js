// Global variable for user role (accessible across scripts)
window.role = null;

document.addEventListener("DOMContentLoaded", () => {
  // Get the cookie named "user"
  const userCookie = document.cookie.split("; ").find(c => c.startsWith("user="));

  if (userCookie) {
    try {
      // Parse the cookie value (JSON object with user details)
      const user = JSON.parse(decodeURIComponent(userCookie.split("=")[1]));
      // Set the global role (admin/employee/etc.)
      window.role = user.role || null;           
    } catch (err) {
      console.error("Error decoding the cookie:", err);
      window.role = null;
    }
  }

  // If no user cookie exists → redirect to login page
  if (!userCookie) {
    window.location.href = "../YVCoffe_cafeteria-website-main/frontend_customer/login.html";
    return;
  }

  // Choose which navbar file to load based on the role
  const navbarFile = window.role === "admin" ? "admin_navbar.html" : "employee_navbar.html";

  // Fetch the navbar file and insert it into the placeholder
  fetch(navbarFile)
    .then(res => res.text())
    .then(html => {
      const container = document.getElementById("navbar-placeholder");
      if (container) {
        container.innerHTML = html;

        // Highlight the current active page in the menu
        const currentPage = location.pathname.split("/").pop();
        document.querySelectorAll(".menu a").forEach(link => {
          if (link.getAttribute("href") === currentPage) {
            link.parentElement.classList.add("active");
          }
        });

        // Update the user button (👤 מנהל / עובד)
        const userButton = document.getElementById("user-button");
        if (userButton && window.role) {
          const roleText = window.role === "admin" ? "מנהל" : "עובד";
          userButton.textContent = `👤 ${roleText} ▾`;
          userButton.onclick = toggleUserMenu; // open/close dropdown on click
        }

        // Attach logout function to the logout button inside dropdown
        const logoutBtn = document.querySelector("#user-dropdown a");
        if (logoutBtn) logoutBtn.onclick = logout;
      }

      // Dispatch custom event to notify that role is ready globally
      window.dispatchEvent(new Event('role-ready'));
    })
    .catch(console.error);
});

// Toggle dropdown menu for user button
window.toggleUserMenu = function () {
  const dropdown = document.getElementById("user-dropdown");
  if (dropdown) dropdown.classList.toggle("show");
};

// Ensure page reloads properly when user navigates back/forward
window.addEventListener("pageshow", function (event) {
  if (event.persisted || performance.getEntriesByType("navigation")[0].type === "back_forward") {
    window.location.reload();
  }
});

// Logout function: clear localStorage and all user cookies, then redirect to login
window.logout = function () {
  localStorage.clear();
  document.cookie = "role=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  document.cookie = "user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  document.cookie = "userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  window.location.href = "../YVCoffe_cafeteria-website-main/frontend_customer/login.html";
};
