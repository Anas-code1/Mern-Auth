const transporter = {
  sendMail: async (mailOptions) => {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "accept": "application/json",
        "content-type": "application/json",
        "api-key": process.env.SMTP_PASS,
      },
      body: JSON.stringify({
        sender: {
          email: mailOptions.from || process.env.SENDER_EMAIL,
          name: "MERN Auth App",
        },
        to: [
          {
            email: mailOptions.to,
          },
        ],
        subject: mailOptions.subject,
        textContent: mailOptions.text,
        htmlContent: mailOptions.html || mailOptions.text,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || `Brevo API returned status ${response.status}`);
    }
    return data;
  },
};

export default transporter;
