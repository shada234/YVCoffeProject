// backend/utils/emailService.js
/**
 * emailService.js — Brevo SMTP via Nodemailer.
 * Exposes: sendResetEmail, sendWelcomeEmail, sendVerificationEmail.
 * Env needed: SMTP_USER, SMTP_KEY. Uses port 587 (STARTTLS).
 * Tip: replace localhost links with your HTTPS domain in production.
 */

const nodemailer = require("nodemailer");
require("dotenv").config();

// Reusable transporter (Brevo SMTP)

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false, // TLS (לא SSL)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_KEY
  }
});



/** Send password-reset email with a button linking to `resetLink`. */

async function sendResetEmail(to, resetLink) {
  try {
    console.log("🔗 resetLink שנשלח במייל:", resetLink);
    await transporter.sendMail({
      from: 'YVCoffe ☕ <sershaden@gmail.com>',
      to,
      subject: "איפוס סיסמה - YVCoffe",
html: `
  <div style="font-family: Arial, sans-serif; direction: rtl; text-align: right;">
    <h2>איפוס סיסמה</h2>
    <p>לצורך איפוס הסיסמה שלך, לחצי על הכפתור הבא:</p>
    <a href="${resetLink}"
       style="display: inline-block; padding: 10px 20px; background-color: #c57464; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">
       אפס סיסמה
    </a>
    <p style="margin-top: 20px; font-size: 13px; color: gray;">
      אם לא את/ה ביקשת את הבקשה הזו, פשוט התעלמ/י מהמייל.
    </p>
  </div>
`

    });

    console.log("✅ מייל איפוס סיסמה נשלח ל:", to);
  } catch (error) {
    console.error("❌ שגיאה בשליחת מייל איפוס:", error);
    throw error;
  }
}


/** Send a simple welcome email after successful signup. */

async function sendWelcomeEmail(to, fullName) {
  
  try {
    await transporter.sendMail({
      from: 'YVCoffe ☕ <sershaden@gmail.com>',
      to,
      subject: "🎉 ברוך/ה הבא/ה ל־YVCoffe!",
html: `
  <table dir="rtl" style="width: 100%; font-family: Arial, sans-serif; text-align: right;">
    <tr>
      <td>
        <h2>שלום ${fullName},</h2>
        <p>תודה שנרשמת למערכת ההזמנות של <strong>YVCoffe ☕</strong>.</p>
        <p>אנו שמחים שהצטרפת אלינו ומאחלים לך חווית שימוש נעימה!</p>
        <p style="margin-top: 20px; font-size: 12px; color: gray;">אין צורך להשיב למייל זה.</p>
      </td>
    </tr>
  </table>
`

    });

    console.log("✅ מייל ברכה נשלח ל:", to);
  } catch (error) {
    console.error("❌ שגיאה בשליחת מייל ברכה:", error);
    throw error;
  }
}



/** Send email-verification message with one-time token link. */
async function sendVerificationEmail(to, fullName, token) {
  try {
    const verifyLink = `http://localhost:3000/verify-email.html?token=${token}&email=${to}`;
    console.log("🔗 verifyLink שנשלח במייל:", verifyLink);

    await transporter.sendMail({
      from: 'YVCoffe ☕ <sershaden@gmail.com>',
      to,
      subject: "אימות כתובת מייל - YVCoffe",
      html: `
        <div style="font-family: Arial, sans-serif; direction: rtl; text-align: right;">
          <h2>שלום ${fullName},</h2>
          <p>כדי להשלים את ההרשמה, נא לאמת את כתובת המייל שלך על ידי לחיצה על הקישור הבא:</p>
          <a href="${verifyLink}"
             style="display: inline-block; padding: 10px 20px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">
             אמת כתובת מייל
          </a>
          <p style="margin-top: 20px; font-size: 13px; color: gray;">
            אם לא את/ה זה שביצעת את ההרשמה, ניתן להתעלם מהמייל.
          </p>
        </div>
      `
    });

    console.log("✅ מייל אימות נשלח ל:", to);
  } catch (error) {
    console.error("❌ שגיאה בשליחת מייל אימות:", error);
    throw error;
  }
}

// Export public API
module.exports = {
  sendResetEmail,
  sendWelcomeEmail,
  sendVerificationEmail 
};


