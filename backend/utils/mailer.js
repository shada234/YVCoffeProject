/**
 * mailer.js — Brevo SMTP via Nodemailer.
 * Exports sendResetEmail(to, token). Requires SMTP_KEY in .env.
 */


const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  auth: {
    user: "8d3454001@smtp-brevo.com",     
    pass: process.env.SMTP_KEY          
  }
});


/** Send password reset email with a token link. */

function sendResetEmail(to, token) {
  const resetLink = `http://localhost:5500/reset-password.html?token=${token}`;
  const mailOptions = {
    from: '"YVCoffe Support" <8d3454001@smtp-brevo.com>',
    to,
    subject: "🔐 איפוס סיסמה ל-YVCoffe",
    html: `
      <h3>שלום 👋</h3>
      <p>קיבלת בקשה לאיפוס סיסמה.</p>
      <p>לחץ כאן כדי לאפס את הסיסמה:</p>
      <a href="${resetLink}">איפוס סיסמה</a>
      <br><br>
      <small>אם לא ביקשת איפוס, ניתן להתעלם מההודעה הזו.</small>
    `
  };

  return transporter.sendMail(mailOptions);
}

module.exports = { sendResetEmail };
