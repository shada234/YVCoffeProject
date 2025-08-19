/**
 * passport.js — Google OAuth 2.0 via Passport.
 * Requires env: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET.
 * Note: callbackURL must match the URL configured in Google Cloud.
 * Behavior: on first login creates a "customer" user without a password.
 */




const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/user');

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "/api/auth/google/callback"
}, async (accessToken, refreshToken, profile, done) => {
  try {
    const email = profile.emails[0].value;
    const name = profile.displayName;


    // Find or create user (Google accounts don't need a local password)

    let user = await User.findOne({ email });
    if (!user) {
      user = new User({
        email,
        fullName: name,
        role: "customer",
        password: "", // אין צורך בסיסמה עבור Google
      });
      await user.save();
    }

    return done(null, user);
  } catch (err) {
    return done(err, null);
  }
}));


// Minimal session glue

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  User.findById(id)
    .then(user => done(null, user))
    .catch(err => done(err, null));
});
