

/* ============================================================
 * HOME — Carousel (slides + dot indicators)
 * Runs after DOM is ready. Assumes .carousel-track, .carousel-item,
 * and .indicator exist on the page.
 * ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
    let track = document.querySelector(".carousel-track");
    let indicators = document.querySelectorAll(".indicator");
    let items = document.querySelectorAll(".carousel-item");
    let totalSlides = items.length;
    let index = 0;
    let isTransitioning = false;
    const TRANSITION_MS = 1000;



  if (!track || items.length === 0) return; 
 
  // Clone the first slide at the end → seamless loop
    let firstClone = items[0].cloneNode(true);
    track.appendChild(firstClone);

  // Toggle active state for dots
    function updateIndicators() {
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle("active", i === index);
        });
    }


  // Move to the next slide with smooth transition
    function moveSlide() {
        if (isTransitioning) return; // prevent rapid clicks
        isTransitioning = true;

        index++;
        track.style.transform = `translateX(-${index * 100}%)`;
        track.style.transition = "transform 1s ease-in-out";

    // If we reached the cloned slide → snap back to the first real slide

        if (index === totalSlides) { 
            setTimeout(() => {
                track.style.transition = "none"; // temporarily remove animation
                track.style.transform = "translateX(0%)"; // jump back to start
                index = 0;
                isTransitioning = false;
                 updateIndicators();
}, TRANSITION_MS); // wait for the animation to complete

        } else {
            setTimeout(() => {
                isTransitioning = false;
            }, TRANSITION_MS);
        }

        updateIndicators();
    }


  // Clicking a dot jumps to its slide

    indicators.forEach((indicator, i) => {
        indicator.addEventListener("click", function () {
            index = i;
            track.style.transform = `translateX(-${index * 100}%)`;
            track.style.transition = "transform 1s ease-in-out";
            updateIndicators();
        });
    });

    setInterval(moveSlide, 5000); // auto-advance every 5 seconds
    updateIndicators();
});


/* ============================================================
 * HOME — About section (accordion + smooth navigation)
 * ============================================================ */


document.addEventListener("DOMContentLoaded", function () {
  // 1) Accordion: open/close with only one item active
  document.querySelectorAll(".me-accordion-button").forEach(button => {
    button.addEventListener("click", function () {
      const item = this.parentElement;
      const content = item.querySelector(".accordion-content");
      const isActive = item.classList.contains("active");

      // Close all items
      document.querySelectorAll(".accordion-item").forEach(i => {
        i.classList.remove("active");
const c = i.querySelector(".accordion-content");
if (c) c.style.display = "none";
      });

      // Open the clicked one (if it wasn’t already open)
      if (!isActive) {
        item.classList.add("active");
        content.style.display = "block";
      }
    });
  });

  // 2) Links with data-target:
  // If we are already on home.html → smooth scroll; else → navigate with ?scroll=
  document.querySelectorAll("a[data-target]").forEach(link => {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const targetId = this.getAttribute("data-target");

      if (window.location.pathname.includes("home.html")) {
        // Already on home → scroll directly to section
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        // Came from another page → pass the desired section via URL
        window.location.href = `home.html?scroll=${targetId}`;
      }
    });
  });

  // 3) If we arrived with ?scroll=... from another page → smooth scroll after load
  const urlParams = new URLSearchParams(window.location.search);
  const scrollTarget = urlParams.get("scroll");
  const cameFromOtherPage = document.referrer && !document.referrer.includes("home.html");

  if (scrollTarget && cameFromOtherPage) {
    const targetElement = document.getElementById(scrollTarget);
    if (targetElement) {
      setTimeout(() => {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }
});


/* ============================================================
 * SHARED — Navbar injection + behavior
 * Loads navbar.html into #navbar-container, shows user name from cookie,
 * re-binds data-target links, and handles optional scroll on load.
 * ============================================================ */


document.addEventListener("DOMContentLoaded", function () {
  fetch("navbar.html")
    .then(res => res.text())
    .then(data => {
    const navbarHost = document.getElementById("navbar-container");
    if (!navbarHost) return; // guard: navbar container not found on this page
    navbarHost.innerHTML = data;


      // Show the username from cookie in the navbar (if the element exists)
    const usernameCookie = getCookie("username");
const authText = document.getElementById("home-auth-text");
if (usernameCookie && authText) {
  authText.textContent = usernameCookie;
  authText.href = "#";
}


      // 1) Re-bind data-target links (inside the injected navbar)
      document.querySelectorAll("a[data-target]").forEach(link => {
        link.addEventListener("click", function (event) {
          event.preventDefault();
          const targetId = this.getAttribute("data-target");

          if (window.location.pathname.includes("home.html")) {
            const target = document.getElementById(targetId);
            if (target) {
              target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          } else {
            window.location.href = `home.html?scroll=${targetId}`;
          }
        });
      });

      // 2) If we came with ?scroll=... → scroll then remove the param from URL
      const urlParams = new URLSearchParams(window.location.search);
      const scrollTarget = urlParams.get("scroll");

      if (scrollTarget) {
        const el = document.getElementById(scrollTarget);
        if (el) {
          setTimeout(() => {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            window.history.replaceState({}, document.title, window.location.pathname);
          }, 300);
        }
      } else {
        // If not → ensure the page starts at the top after everything is ready
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "auto" });
        }, 0);
      }
    })
  
  .catch(err => console.error("Failed to load navbar:", err));

});


/* ============================================================
 * SHARED — Footer injection for all pages
 * After footer is injected, call updateUserNavbar() to finalize user area.
 * ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  fetch("footer.html")
    .then(res => res.text())
    .then(data => {
const footerHost = document.getElementById("footer-container");
if (!footerHost) return; // guard: footer container not found on this page
footerHost.innerHTML = data;
updateUserNavbar();

    })


        .catch(err => console.error("Failed to load footer:", err));

});


/* ============================================================
 * SHARED — Update user area in navbar (name, dropdown, logout)
 * Fetches user by ID from localStorage, shows name, wires dropdown + logout.
 * ============================================================ */

function updateUserNavbar() {
  const userId = localStorage.getItem("userId");
  const authText = document.getElementById("home-auth-text");
  const dropdownMenu = document.getElementById("home-auth-menu");
  const logoutBtn = document.getElementById("home-logout");
  const authContainer = document.querySelector(".auth-container");

  if (userId && authText) {
    fetch(`http://localhost:3000/api/auth/user/${userId}`)
      .then(res => {
        if (!res.ok) {

          // If user not found in DB → clear state and go to login
          localStorage.clear();
          deleteCookie("username");
          deleteCookie("userId");
          window.location.href = "login.html";
          throw new Error("User not found");
        }
        return res.json();
      })
      .then(data => {
        if (data.name) {
          authText.textContent = data.name;
          authText.href = "#";

          if (authContainer && dropdownMenu && logoutBtn) {
            let hideTimeout;

            authContainer.addEventListener("mouseenter", () => {
              clearTimeout(hideTimeout);
              dropdownMenu.style.display = "flex";
            });

            authContainer.addEventListener("mouseleave", () => {
              hideTimeout = setTimeout(() => {
                dropdownMenu.style.display = "none";
              }, 300);
            });

            dropdownMenu.addEventListener("mouseenter", () => {
              clearTimeout(hideTimeout);
            });

            dropdownMenu.addEventListener("mouseleave", () => {
              hideTimeout = setTimeout(() => {
                dropdownMenu.style.display = "none";
              }, 300);
            });

            logoutBtn.addEventListener("click", () => {
              localStorage.clear();
              deleteCookie("username");
              deleteCookie("userId");
              location.reload();
            });
          }
        }
      })
      .catch(err => console.error("שגיאה בשליפת שם המשתמש:", err));
  }
}



/*-----------------------------------------------------------------------------------------------------------------------------------------------*/
/* Log in */
// This module handles: sign-up, login, email existence check, and password reset.
// It sends requests to the backend, stores user data locally, and controls the Login/Register modals.




// Remember the previous page to return to it after login (same-origin only)
(function rememberPreviousPage() {
  try {
    const ref = document.referrer; // the page we came from
    const sameOrigin = ref && new URL(ref, location.origin).origin === location.origin;

    // Extract path safely
    const refPath = ref ? new URL(ref, location.origin).pathname : '';

    // Pages we NEVER want to bounce back to
    const isReset = /\/reset_password\.html$/i.test(refPath) || /from=reset/i.test(ref);
    const isAuthPage = /\/(login|signUp)\.html$/i.test(refPath);

    if (sameOrigin && !isAuthPage && !isReset) {
      sessionStorage.setItem('next', ref);
    } else if (isReset) {
      // אם הגיעו מה־reset — ננקה כדי שלא נחזור לשם לעולם
      sessionStorage.removeItem('next');
    }
  } catch (e) {
    // ignore parse errors
  }
})();




// Email check: if the email exists → open the login modal; otherwise → open the registration modal.
window.checkEmail = async function () {
  const email = document.getElementById("email").value.trim();

  if (!email) {
    alert("נא להזין כתובת מייל");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/auth/check-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    const data = await res.json();
    console.log("Data from login:", data);

    // When the backend returns exists=true → show login; otherwise → show register.
    if (res.ok && data.exists) {
      modalLogin.style.display = "flex";
    } else {
      modalRegister.style.display = "flex";
    }

  } catch (err) {
    console.error(err);
    alert("שגיאה בבדיקת המשתמש");
  }
}



// Modal element references (loaded from the HTML):
const modalLogin = document.getElementById("modal-login");       // Login modal
const modalRegister = document.getElementById("modal-register"); // Register modal

// Close a modal by id (e.g., closeModal("modal-register")).
function closeModal(modal) {
  document.getElementById(modal).style.display = "none";
}

// Submit registration data to the server.
// On success: close the register modal and open the login modal.
async function submitRegistration() {
  const checkbox = document.getElementById("agree-checkbox");
  if (!checkbox.checked) {
    alert("יש לאשר את תנאי השימוש ומדיניות הפרטיות כדי להמשיך");
    return; // Stop the registration flow until terms are accepted
  }

  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const password = document.getElementById("password").value.trim();

  // Basic required fields check
  if (!email || !phone || !firstName || !lastName || !password) {
    alert("נא למלא את כל השדות");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        phone,
        fullName: `${firstName} ${lastName}`,
      })
    });

    const data = await res.json();

    if (res.ok) {
      alert(" נרשמת בהצלחה! עכשיו התחבר");
      closeModal("modal-register");
      modalLogin.style.display = "flex"; // Open login modal
    } else {
      // If server indicates the user already exists → switch to login modal
      if (data.message.includes("קיים")) {
        alert(" משתמש כבר קיים. התחבר במקום.");
        closeModal("modal-register");
        modalLogin.style.display = "flex"; // Show login
      } else {
        alert(data.message || "שגיאה בהתחברות");
      }
    }
  } catch (error) {
    console.error(error);
    alert("שגיאה בשרת");
  }
}


// Login for an existing user – verifies server response, stores user data, and redirects by role.
async function loginUser() {
  // Simple cookie setter for username/userId/role/user (scoped to path=/)
  function setCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = name + '=' + encodeURIComponent(value) + '; expires=' + expires + '; path=/';
  }

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    alert("אנא הזן אימייל וסיסמה");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      credentials: "include", // Required when the server sets cookies (SameSite/HttpOnly)
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    // Handle server errors (e.g., unverified email or wrong credentials)
    if (!res.ok) {
      // Specific case: email not verified
      if (res.status === 401 && data.message.includes("אמת את כתובת")) {
        alert(data.message); // Ask the user to verify their email before logging in
        return;
      }

      // Generic login error
      alert(data.message || "שגיאה בהתחברות");
      return;
    }

    // Login succeeded
    alert("התחברת בהצלחה!");

    // Local login flag for UI
    localStorage.setItem("userLoggedIn", "true");

    // Store cookie-based user data (for quick access in other pages)
    setCookie("username", data.user.fullName, 7);
    setCookie("userId", data.user._id, 7);
    setCookie("role", data.user.role, 7);
    setCookie("user", JSON.stringify(data.user), 7); // Full user object (non-sensitive fields)

    // Store also in localStorage for UI components
    localStorage.setItem("userId", data.user._id);
    localStorage.setItem("userEmail", data.user.email);
    localStorage.setItem("username", data.user.fullName); // Displayed in navbar
    localStorage.setItem("userPhone", data.user.phone || "");
    localStorage.setItem("user", JSON.stringify(data.user)); // Full object for convenience

    // Redirect by role
// Prefer returning to the page we came from; fallback to role-based redirects
const nextUrl = sessionStorage.getItem('next');
if (nextUrl) {
  sessionStorage.removeItem('next'); // optional cleanup
  window.location.href = nextUrl;
} else {
  // fallback: your existing redirects by role
// ✅ Redirect by role (עדיפות לתפקיד; next רק ללקוח)
if (data.user.role === "admin") {
  sessionStorage.removeItem('next');
  window.location.href = "../../frontend_employer/emp_home.html";
} else if (data.user.role === "employee") {
  sessionStorage.removeItem('next');
  window.location.href = "../../frontend_employer/active_order.html";
} else {
  // customer בלבד: אפשר לחזור לדף שממנו הגענו
  const nextUrl = sessionStorage.getItem('next');
  if (nextUrl) {
    sessionStorage.removeItem('next');
    window.location.href = nextUrl;
  } else {
    window.location.href = "home.html";
  }
}

}


  } catch (err) {
    console.error("שגיאה:", err);
    alert("שגיאה בשרת");
  }
}
// Login for an existing user – verifies server response, stores user data, and redirects by role.
async function loginUser() {
  // Simple cookie setter for username/userId/role/user (scoped to path=/)
  function setCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = name + '=' + encodeURIComponent(value) + '; expires=' + expires + '; path=/';
  }

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    alert("אנא הזן אימייל וסיסמה");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      credentials: "include", // server sets cookies (SameSite/HttpOnly)
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    // Server-side errors (e.g., unverified email or wrong credentials)
    if (!res.ok) {
      if (res.status === 401 && data.message.includes("אמת את כתובת")) {
        alert(data.message);
        return;
      }
      alert(data.message || "שגיאה בהתחברות");
      return;
    }

    // Login succeeded
    alert("התחברת בהצלחה!");
    localStorage.setItem("userLoggedIn", "true");

    // Persist user info (cookies + localStorage)
    setCookie("username", data.user.fullName, 7);
    setCookie("userId", data.user._id, 7);
    setCookie("role", data.user.role, 7);
    setCookie("user", JSON.stringify(data.user), 7);

    localStorage.setItem("userId", data.user._id);
    localStorage.setItem("userEmail", data.user.email);
    localStorage.setItem("username", data.user.fullName);
    localStorage.setItem("userPhone", data.user.phone || "");
    localStorage.setItem("user", JSON.stringify(data.user));

    // === Redirect (ROLE-FIRST) ===
    // Admin/Employee always go to employer area (ignore any existing `next`)
    const role = data.user.role;
    if (role === "admin") {
      sessionStorage.removeItem('next');
      window.location.href = "../../frontend_employer/emp_home.html";
      return;
    }
    if (role === "employee") {
      sessionStorage.removeItem('next');
      window.location.href = "../../frontend_employer/active_order.html";
      return;
    }

    // Customer: may return to the previous customer page if recorded
    const nextUrl = sessionStorage.getItem('next');
    if (nextUrl) {
      sessionStorage.removeItem('next');
      window.location.href = nextUrl;
    } else {
      window.location.href = "home.html";
    }

  } catch (err) {
    console.error("שגיאה:", err);
    alert("שגיאה בשרת");
  }
}



// Show the "Forgot Password" modal instead of the login modal.
function showForgotPasswordModal() {
  document.getElementById("modal-login").style.display = "none";
  document.getElementById("modal-forgot").style.display = "flex";
}

// Send a password reset link to the user's email via the server API.
async function sendResetLink() {
  const email = document.getElementById("forgotEmail").value.trim();

  if (!email) {
    alert("אנא הזן כתובת אימייל");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    const data = await res.json();
    alert(data.message || "קישור לאיפוס סיסמה נשלח למייל");

  } catch (err) {
    alert("שגיאה בשליחת הבקשה לשרת");
    console.error(err);
  }
}



/*----------------------------------------------------------*/
  /* login (UI state) */
  // This block does NOT perform login/sign-up.
  // It only checks localStorage to reflect the login status on the UI (name, profile, orders, logout, etc.)
  function setupLoginStatus() {
    let isLoggedIn = localStorage.getItem("userLoggedIn");
    let userEmail = localStorage.getItem("userEmail");
    let username = localStorage.getItem("username");

    let usernameText = document.getElementById("username-text");
    let profileHeader = document.getElementById("profile-header");
    let profileUsername = document.getElementById("profile-username");

    // If navbar/profile elements are not loaded yet, exit silently (e.g., when navbar is injected dynamically)
    if (!usernameText || !profileHeader || !profileUsername) {
      console.warn("אלמנטים של התחברות לא נטענו עדיין");
      return;
    }

    if (isLoggedIn === "true") {
      // Show user identity and reveal profile area + links
      usernameText.textContent = username;
      profileUsername.textContent = userEmail;
      profileHeader.style.display = "block";

      document.getElementById("login-link").style.display = "none";
      document.getElementById("profile-link").style.display = "block";
      document.getElementById("orders-link").style.display = "block";
      document.getElementById("logout-link").style.display = "block";
    } else {
      // Hide profile area and show only the login link
      usernameText.textContent = "התחברות";
      profileHeader.style.display = "none";
      document.getElementById("login-link").style.display = "block";
      document.getElementById("profile-link").style.display = "none";
      document.getElementById("orders-link").style.display = "none";
      document.getElementById("logout-link").style.display = "none";
    }

    // Logout button handler: clear local flags and reload the page.
    // (Note: if you also use server sessions/cookies, consider calling a backend /logout endpoint too.)
    const logoutLink = document.getElementById("logout-link");
    if (logoutLink) {
      logoutLink.addEventListener("click", function () {
localStorage.removeItem("userLoggedIn");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("username");
  localStorage.removeItem("userId");
  localStorage.removeItem("user");
  localStorage.removeItem("userPhone");
  localStorage.removeItem("role");


  sessionStorage.removeItem("next");

  // מחיקת קוקיות אם את משתמשת בהן (התאימי לשמות אצלך)
  document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; samesite=lax";
  document.cookie = "userId=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; samesite=lax";
  document.cookie = "role=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; samesite=lax";
  document.cookie = "user=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; samesite=lax";

  alert("התנתקת בהצלחה!");
  // עדיף לנווט למסך ההתחברות (ולא reload) כדי לא להשאיר referrer בעייתי
  window.location.href = "login.html";
      });
    }
  }


/*------------------------------------------------------------------------------------------------------------------------------------*/
/* menuPage */

// Holds the entire menu grouped by station and categories
let menuData = {}; // משתנה שמכיל את התפריט המלא לפי תחנות וקטגוריות

// Fetch menu data from the backend API
async function fetchMenuData() {
  try {
    const response = await fetch('http://localhost:3000/api/menu');
    const menuItems = await response.json();
    return menuItems;
  } catch (error) {
    console.error('שגיאה בטעינת התפריט:', error);
    return [];
  }
}

// Extract "station" key from the URL query (?station=...)
function getStationFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("station");
}

// On page load: if station is meat cafeteria → render addons UI,
// then load and render the menu for the current station.
document.addEventListener("DOMContentLoaded", () => {
  const station = getStationFromURL();

  if (station === "cafeteria_meat") {
    const trayContainer = document.getElementById("tray-top");
    if (trayContainer) {
      trayContainer.innerHTML = `
        <section class="tray-section-inline">
          <h2 class="tray-title">למלא את המגש שלך</h2>
          <img src="מגש ריק.png" alt="מגש ריק" class="empty-tray-inline">
        </section>
      `;
    }

    // Render bottom addons (checkboxes) for the meat station
    document.getElementById("addons-bottom").innerHTML = `
      <section class="addons-section">
        <h3>תוספות לבחירה:</h3>
        <div class="addon-category">
          <h4>רטבים ותיבול:</h4>
          <label><input type="checkbox" class="addon-checkbox" data-name="טחינה" data-price="1"> טחינה - 1₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="עמבה" data-price="1.5"> עמבה - 1.5₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="מיו / מיו שום" data-price="1"> מיו / מיו שום - 1₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="קטשופ" data-price="0.5"> קטשופ - 0.5₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="חרדל" data-price="0.5"> חרדל - 0.5₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="סחוג ירוק / אדום" data-price="1"> סחוג ירוק / אדום - 1₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="שום כתוש" data-price="1"> שום כתוש - 1₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="רוטב צ'ילי מתוק" data-price="1"> רוטב צ'ילי מתוק - 1₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="רוטב סויה" data-price="0.5"> רוטב סויה - 0.5₪</label>
        </div>

        <div class="addon-category">
          <h4>תיבול יבש:</h4>
          <label><input type="checkbox" class="addon-checkbox" data-name="מלח ופלפל" data-price="0"> מלח ופלפל</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="זעתר" data-price="0.5"> זעתר - 0.5₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="סומאק" data-price="0.5"> סומאק - 0.5₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="פפריקה" data-price="0.5"> פפריקה - 0.5₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="לימון סחוט / פלחים" data-price="1"> לימון סחוט / פלחים - 1₪</label>
        </div>

        <div class="addon-category">
          <h4>אקסטרה קטנות:</h4>
          <label><input type="checkbox" class="addon-checkbox" data-name="פרוסות לחם / פיתה" data-price="1.5"> פרוסות לחם / פיתה - 1.5₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="ביצים קשות" data-price="2"> ביצים קשות - 2₪</label>
          <label><input type="checkbox" class="addon-checkbox" data-name="זיתים / חמוצים" data-price="1"> זיתים / חמוצים - 1₪</label>
        </div>
      </section>
    `;

    // Add/remove selected addon to the cart (for meat station)
    function addAddonToCart(name, price) {
      let cart = getCart(); // global helper (defined in script.js)
      let item = cart.find(item => item.name === name);
      if (item) {
        item.quantity++;
      } else {
        cart.push({
          name,
          price: parseFloat(price), // ensure numeric price (supports decimals)
          image: "images/addons.png",
          quantity: 1
        });
      }
      saveCart(cart);     // global helper
      updateCartCount();  // global helper
    }

    // Listen to checkbox changes: add when checked, remove when unchecked
    document.addEventListener("change", function (e) {
      if (e.target.classList.contains("addon-checkbox")) {
        const name = e.target.dataset.name;
        const price = parseFloat(e.target.dataset.price);
        if (e.target.checked) {
          addAddonToCart(name, price);
        } else {
          removeFromCartByName(name); // global helper expected in script.js
        }
      }
    });
  }

  // Finally, load and render the menu for the selected station
  loadMenu();
});

// Load the menu for the current station, group by category, render, and attach search.
async function loadMenu() {
  const station = getStationFromURL();
  /** updateStationTitle(station); */ // optional header update if used elsewhere

  const menuContainer = document.getElementById("menu-items");
  if (!menuContainer) return;

  const menuItems = await fetchMenuData();
  const filteredItems = menuItems.filter(item => item.station === station);

  // Build menuData[station][category] = [items...]
  menuData[station] = {};
  filteredItems.forEach(item => {
    if (!menuData[station][item.category]) menuData[station][item.category] = [];
    menuData[station][item.category].push(item);
  });

  if (filteredItems.length === 0) {
    menuContainer.innerHTML = "<p> לא נמצא תפריט לתחנה זו</p>";
    return;
  }

  // Group items by category for rendering
  menuContainer.innerHTML = "";
  const categories = {};
  filteredItems.forEach(item => {
    if (!categories[item.category]) categories[item.category] = [];
    categories[item.category].push(item);
  });

  // Render each category and its items
  for (const categoryName in categories) {
    const categorySection = document.createElement("div");
    categorySection.classList.add("category-section");

    const categoryTitle = document.createElement("h2");
    categoryTitle.classList.add("category-title");
    categoryTitle.textContent = categoryName;
    categorySection.appendChild(categoryTitle);

    const itemsContainer = document.createElement("div");
    itemsContainer.classList.add("category-items");

    categories[categoryName].forEach(item => {
      const itemElement = document.createElement("div");
      itemElement.classList.add("menu-item");

      // Visual flag for out-of-stock items
      if (item.available === false) {
        itemElement.classList.add("out-of-stock");
      }

      // Render product card (image, name, price, and add-to-cart OR out-of-stock)
      // NOTE: Relies on addToCart(name, price, image, btn) defined globally in script.js
      itemElement.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="menu-item-image" onerror="this.src='images/placeholder.png';">
        <h3>${item.name}</h3>
        <div class="menu-item-bottom">
          <p class="menu-price">${item.price}₪</p>
          ${
            item.available !== false
            ? `<button class="add-to-cart" onclick="addToCart('${item.name}', '${item.price}', '${item.image}', this)">
                 <img src="add-to-cart.png" alt="הוסף לעגלה">
               </button>`
            : `<div class="out-of-stock-label">❌ אזל מהמלאי</div>`
          }
        </div>
      `;
      itemsContainer.appendChild(itemElement);
    });

    categorySection.appendChild(itemsContainer);
    menuContainer.appendChild(categorySection);
  }

  // Simple client-side search (filters cards by text content)
  const searchInput = document.getElementById('product-search');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const searchTerm = this.value.toLowerCase();
      const products = document.querySelectorAll('.menu-item');
      products.forEach(product => {
        const text = product.textContent.toLowerCase();
        product.style.display = text.includes(searchTerm) ? 'block' : 'none';
      });
    });
  }
}


/*---------------------------------------------------------------------------------------------------------------*/
/* cartPage */
/* LocalStorage cart persistence */

// Key used to store the cart in localStorage
const cartKey = "shoppingCart";

// Get the current cart from localStorage (or [] if empty)
function getCart() {
    return JSON.parse(localStorage.getItem(cartKey)) || [];
}

// Save the given cart array back to localStorage
function saveCart(cart) {
    localStorage.setItem(cartKey, JSON.stringify(cart));
}


/**
 * Find a product by name from the global menuData (filtered by current station).
 * Expects menuData to be populated elsewhere (menu page logic).
 */
function findProductByName(productName) {
    const clean = str => str.trim();
    const station = new URLSearchParams(window.location.search).get("station");
  
    if (!menuData[station]) return null;
  
    for (const category in menuData[station]) {
      for (const item of menuData[station][category]) {
        if (clean(item.name) === clean(productName)) {
          return item;
        }
      }
    }
    return null;
}
  

/**
 * Add a product to the cart.
 * If the product has extras defined → open the extras modal instead of adding directly.
 * Otherwise, increment quantity if exists; or push a new item with quantity=1.
 * Also gives quick UI feedback on the add-to-cart button.
 */
function addToCart(name, price, image, button) {
    const product = findProductByName(name);

    if (product && product.extras) {
      openProductModal(product);
      return;
    }
  
    // No extras → proceed with a simple add/increment
    let cart = getCart();
    let item = cart.find(item => item.name === name);
  
    if (item) {
      item.quantity++;
    } else {
      // Ensure numeric price (price may include "₪")
      cart.push({ name, price: parseFloat(price.replace("₪", "")), image, quantity: 1 });
    }
  
    saveCart(cart);
    updateCartCount();
  
    // Minimal success animation/feedback on the button
    button.classList.add("added-to-cart");
    button.innerHTML = '<span style="color: black;">✔</span>';
  
    setTimeout(() => {
      button.classList.remove("added-to-cart");
      button.innerHTML = `<img src="add-to-cart.png" alt="הוסף לעגלה">`;
    }, 1500);
}
  
  

/**
 * Update the cart badge/count in the navbar (sum of quantities).
 * Safe to call on any page; will only update if #cart-count exists.
 */
function updateCartCount() {
    const cart = getCart();
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById("cart-count");

    if (cartCountElement) {
        cartCountElement.innerText = " " + cartCount;
    }
}

/**
 * Render the cart UI on cart.html (list items + total).
 * If not on the cart page (no #cartPage-items), the function exits quietly.
 */
function updateCartPage() {
    const cart = getCart();
    const cartItems = document.getElementById("cartPage-items");
    const totalPrice = document.getElementById("total-price");

    if (!cartItems) return; // Not on cart page → do nothing

    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p style='text-align:center;'>העגלה ריקה</p>";
        totalPrice.style.display = "none";
    } else {
        totalPrice.style.display = "block";

        cart.forEach((item) => {
            total += item.price * item.quantity;
            const li = document.createElement("li");
            li.classList.add("cart-item");
            li.innerHTML = `
            <div class="cart-item-main">
              <span class="item-name">${item.name}</span>
              <img src="${item.image}" alt="${item.name}" class="cart-item-img" 
                   onerror="this.onerror=null; this.src='add.png';">
            </div>
            <div class="cart-item-bottom">
              <p class="item-price">${item.price}₪</p>
              <div class="cart-item-quantity">
                <button onclick="updateQuantityByName('${item.name}', -1)">-</button>
                <input type="text" value="${item.quantity}" readonly>
                <button onclick="updateQuantityByName('${item.name}', 1)">+</button>
                <button class="remove-item" data-name="${item.name}" title="הסר מהעגלה">
                  <img src="bin.png" alt="הסר" class="bin-icon">
                </button>
              </div>
            </div>
          `;
            cartItems.appendChild(li);
        });
    }

    totalPrice.innerText = `סך הכל: ${total}₪`;
}

/**
 * Render a compact summary of the cart on payment.html
 * (simple list + total price). Exits silently if not on that page.
 */
function updatePaymentPage() {
    const cart = getCart();
    const cartList = document.getElementById("cart-items-list");
    const totalPriceElement = document.getElementById("total-price");

    if (!cartList) return; // Not on payment page → do nothing

    cartList.innerHTML = "";
    let totalPrice = 0;

    if (cart.length === 0) {
        cartList.innerHTML = "<p style='text-align:center;'>העגלה שלך ריקה</p>";
    } else {
        cart.forEach(item => {
            const li = document.createElement("li");
            li.innerHTML = `x ${item.quantity} <strong>${item.name}</strong> - ${item.price * item.quantity}₪` ;
            cartList.appendChild(li);
            totalPrice += item.price * item.quantity;
        });
    }
    totalPriceElement.textContent = `סך הכל: ${totalPrice}₪`;
}

/**
 * Increase/decrease product quantity by name (for +/- buttons).
 * If quantity drops below 1 → remove the item.
 * Re-renders both cart and payment pages if present.
 */
function updateQuantityByName(name, change) {
    let cart = getCart();
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) {
            cart = cart.filter(i => i.name !== name);
        }
        saveCart(cart);
        updateCartPage();
        updatePaymentPage(); // also refresh payment summary if open
    }
}

/**
 * Remove an item from the cart by its name.
 * Re-renders both cart and payment pages and updates the count.
 */
function removeFromCartByName(name) {
    let cart = getCart();
    cart = cart.filter(item => item.name !== name);
    saveCart(cart);
    updateCartPage();
    updatePaymentPage(); // also refresh payment summary if open
    updateCartCount();
}


/**
 * On DOM ready:
 * - Update the navbar cart count.
 * - If on cart.html → render the cart.
 * - If on payment.html → render the payment summary.
 */
document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();

    // If we're on cart.html, render the cart list
    if (document.getElementById("cartPage-items")) {
        updateCartPage();
        // (Delete event for remove buttons is registered globally below)
    }

    // If we're on payment.html, render the summary list there
    if (document.getElementById("cart-items-list")) {
        updatePaymentPage();
    }
});


/**
 * Global click listener: handle "remove item" button on any page.
 * Looks for the closest .remove-item and removes by data-name.
 */
document.addEventListener("click", function (event) {
    const removeBtn = event.target.closest(".remove-item");
    if (removeBtn) {
        const name = removeBtn.getAttribute("data-name");
        if (name) removeFromCartByName(name);
    }
});

/**
 * Toggle custom pickup time input based on the selected radio option.
 * If "custom" is chosen → enable the time input; otherwise disable & reset it.
 * (Assumes radios with name="pickup-time" exist on the page where used.)
 */
function togglePickupTime() {
    const customTimeInput = document.getElementById("custom-pickup-time");
    const selectedOption = document.querySelector('input[name="pickup-time"]:checked').value;

    if (selectedOption === "custom") {
        customTimeInput.disabled = false;
    } else {
        customTimeInput.disabled = true;
        customTimeInput.value = ""; // reset when returning to default option
    }
}

/*-------------------------------------------------------------------------------------------------------*/
/* ===== Payment Page  ===== */

/* Toggle visibility of credit card fields based on selected payment method */
function togglePaymentFields() {
    const creditFields = document.getElementById("credit-card-fields");
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

    creditFields.style.display = (paymentMethod === "credit") ? "block" : "none";
}

/* Format credit card number: add a space every 4 digits */
function formatCardNumber(input) {
    let value = input.value.replace(/\D/g, "");        // Remove non-numeric chars
    value = value.replace(/(.{4})/g, "$1 ").trim();    // Insert space every 4 digits
    input.value = value.substring(0, 19);              // Limit max length to 19 chars
}

/* Format expiry date field: MM/YY */
function formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, "");        // Remove non-numeric chars
    if (value.length > 2) {
        value = value.substring(0, 2) + "/" + value.substring(2, 4);
    }
    input.value = value.substring(0, 5);
}

/* Auto-format credit card input while typing (only if element exists) */
const cardInput = document.getElementById("card-number");
if (cardInput) {
  cardInput.addEventListener("input", function (e) {
    let value = e.target.value.replace(/\D/g, "");     // Keep only digits
    value = value.substring(0, 16);                    // Max 16 digits
    let formatted = value.replace(/(.{4})/g, "$1 ").trim();
    e.target.value = formatted;                        // Insert spaces
  });
}

/* Allow numbers only inside input fields */
function validateNumbers(input) {
  input.value = input.value.replace(/[^0-9]/g, '');
}

/* Validate expiry date: only digits + '/' allowed, auto-insert slash */
function validateExpiryDate(input) {
  let value = input.value.replace(/[^0-9]/g, '');      // Remove non-numeric
  if (value.length >= 3) {
    value = value.substring(0, 4);                     // Limit to 4 digits (MMYY)
    value = value.replace(/(\d{2})(\d{1,2})/, '$1/$2');// Format as MM/YY
  }
  input.value = value;
}

/* Display error message in red inside #payment-status */
function showError(message) {
  const statusMessage = document.getElementById("payment-status");
  statusMessage.style.color = "red";
  statusMessage.innerText = message;
}

/* Display success message in green inside #payment-status */
function showSuccess(message) {
  const statusMessage = document.getElementById("payment-status");
  statusMessage.style.color = "green";
  statusMessage.innerText = message;
}

/* Complete payment: validate data, then send order to server */
function completePayment() {
  const user = JSON.parse(localStorage.getItem("user"));
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const pickupTime = localStorage.getItem("pickupTime");

  // Basic validation before sending order
  if (!user || !pickupTime || cart.length === 0) {
    alert("אנא ודא שהתחברת, בחרת שעת איסוף ויש פריטים בעגלה.");
    return;
  }

  // Send order details to backend (Node.js server)
  fetch("http://localhost:3000/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: user._id,
      fullName: user.fullName,
      phone: user.phone,
      pickupTime,
      station: selectedStation,   // Selected cafeteria station
      items: cart
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.order) {
        console.log("✅ Order successfully sent to server");
      } else {
        alert("Error: " + data.message);
      }
    })
    .catch(err => {
      console.error("❌ Error sending order to server:", err);
      alert("שגיאה בשליחת ההזמנה לשרת");
    });
}


/*---------------------------------------------------------------------------------------------------*/
/* ===== Order Status Page Script ===== */

/* Retrieve cart items from localStorage */
function getCart() {
    return JSON.parse(localStorage.getItem("shoppingCart")) || [];
}

/* Display order details on the Order Status page */
function displayOrderDetails() {
    const cart = getCart();
    const orderItems = document.getElementById("order-items");
    const totalPriceElement = document.getElementById("total-price");

    // Exit if the element is not on the page (safety check)
    if (!orderItems) return;

    orderItems.innerHTML = "";
    let total = 0;

    // If cart is empty → show message
    if (cart.length === 0) {
        orderItems.innerHTML = "<p>❌ לא נמצאו פריטים בהזמנה</p>";
        totalPriceElement.style.display = "none";
    } else {
        totalPriceElement.style.display = "block";

        // Loop through cart items and render them
        cart.forEach((item) => {
            let itemTotalPrice = item.price * item.quantity; // Total price per item
            total += itemTotalPrice; // Add to total sum

            const li = document.createElement("li");
            li.innerHTML = `${itemTotalPrice}₪ - ${item.name} x ${item.quantity} `;
            orderItems.appendChild(li);
        });
    }

    // Show total price
    totalPriceElement.innerText = `סך הכל: ${total}₪`;

    // Generate random order ID (simulation only)
    document.getElementById("order-id").innerText = Math.floor(100000 + Math.random() * 900000);
}

/* On page load → if #order-items exists, display details */
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("order-items")) {
        displayOrderDetails();
    }
});


/*---------------------------------------------------------------------------------------------------*/
/* ===== Orders Page */

/* Save a new order into localStorage */
function saveOrder(cart) {
    // Retrieve existing orders or initialize empty array
    const orders = JSON.parse(localStorage.getItem("userOrders")) || [];
  
    // Create a new order object with date, time, items, total, and status
    const newOrder = {
      date: new Date().toLocaleDateString('he-IL'),                 // Order date (Hebrew locale)
      time: new Date().toLocaleTimeString('he-IL', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),                                                           // Order time
      items: cart,                                                  // Items in the cart
      total: cart.reduce((sum, item) => sum + item.quantity * item.price, 0), // Total price
      status: "בהכנה"                                              // Initial status = "Preparing"
    };
  
    // Add the new order and save back to localStorage
    orders.push(newOrder);
    localStorage.setItem("userOrders", JSON.stringify(orders));
}
  
/* Clear the shopping cart after checkout */
function clearCart() {
    localStorage.removeItem("shoppingCart");  // Remove cart from storage
    updateCartCount();                        // Update cart counter in UI (if exists)
}

  

  /*---------------------------------------------------------------------------------------------------*/
// --- Cookie utils (with security attributes) ---
function setCookie(name, value, days) {
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  // Always set path and SameSite. Add Secure only on HTTPS (avoids errors on localhost http).
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; samesite=lax${secure}`;
}

function deleteCookie(name) {
  // Delete by setting an expired date; keep same attributes (path, samesite, secure) for reliability.
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; samesite=lax${secure}`;
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (let c of cookies) {
    const [key, value] = c.split("=");
    if (key === name) return decodeURIComponent(value || "");
  }
  return null;
}

// --- Consent actions ---
function acceptCookies() {
  // Persist the user’s choice for 30 days
  setCookie("cookiesAccepted", "true", 30);
  const banner = document.getElementById("cookie-banner");
  if (banner) banner.classList.add("hidden");
}

function rejectCookies() {
  // Persist the rejection too, so we don’t re-show the banner
  setCookie("cookiesAccepted", "false", 30);
  const banner = document.getElementById("cookie-banner");
  if (banner) banner.classList.add("hidden");
}

// --- Show banner only if no decision has been stored yet ---
document.addEventListener("DOMContentLoaded", () => {
  const consent = getCookie("cookiesAccepted"); // "true" | "false" | null
  const banner = document.getElementById("cookie-banner");
  if (!consent && banner) {
    banner.classList.remove("hidden");
  }
});


