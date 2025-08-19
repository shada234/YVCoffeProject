// Google OAuth routes: start auth and handle callback; set role cookie and persist user in localStorage.

const express = require('express');
const passport = require('passport');

const router = express.Router();

// Start Google OAuth (request profile & email)
router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Google OAuth callback: on success set role cookie + localStorage and redirect by role
router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/login.html' }),
  (req, res) => {
    const user = req.user;

    // Send a readable (non-HTTP-only) "role" cookie to the client
    res.cookie("role", user.role || 'customer', {
      httpOnly: false,
      sameSite: "Lax"
    });

    // Return a small script that saves user data to localStorage and redirects by role
    res.send(`
      <script>
        // שמירת נתוני המשתמש ב-localStorage
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userEmail', '${user.email}');
        localStorage.setItem('username', '${user.fullName}');
        
        localStorage.setItem('userId', '${user._id}');

        // הפניה למסך לפי תפקיד
        window.location.href = '${user.role === 'employee' ? '/admin-dashboard.html' : '/stations.html'}';
      </script>
    `);
  }
);

module.exports = router;
