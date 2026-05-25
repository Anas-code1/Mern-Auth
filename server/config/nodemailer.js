const transporter = {
  sendMail: async (mailOptions) => {
    const apiKey = process.env.SMTP_PASS;

    if (!apiKey) {
      throw new Error("SMTP_PASS environment variable is missing in your environment configuration.");
    }

    if (apiKey.startsWith("xsmtpsib")) {
      throw new Error(
        "Invalid Key Type: You are using a Brevo SMTP key (starts with 'xsmtpsib'). " +
        "To use the HTTP API, you must generate a REST API key (starts with 'xkeysib') " +
        "from the Brevo dashboard under 'SMTP & API' -> 'API Keys', and set it as SMTP_PASS."
      );
    }

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "accept": "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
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
