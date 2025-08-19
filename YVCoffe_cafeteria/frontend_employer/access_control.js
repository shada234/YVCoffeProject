// ACCESS CONTROL (client-side). Usage: checkAccess(["admin","employee"])

// getCookie: return decoded cookie value or null
function getCookie(name) {
  const cookies = document.cookie.split("; ");
  const cookie = cookies.find(c => c.startsWith(name + "="));
  return cookie ? decodeURIComponent(cookie.split("=")[1]) : null;
}

// checkAccess: allow only roles in allowedRoles; else alert + back()
function checkAccess(allowedRoles = []) {
  const userCookie = getCookie("user");
  let user = null;
  try { if (userCookie) user = JSON.parse(userCookie); }
  catch (err) { console.error("בעיה בפענוח ה־cookie של המשתמש:", err); }

  if (!user || !allowedRoles.includes(user.role)) {
    alert("אין לך הרשאה לצפות בדף זה.");
    window.history.back();
  }
}
