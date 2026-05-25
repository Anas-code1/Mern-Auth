import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 465, // Use 465 to bypass Render's port blocking
  secure: true, // Must be true for port 465
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false, // <-- THIS IS THE MAGIC FIX FOR RENDER
  },
});

export default transporter;
