import Mailgen from "mailgen";
import nodemailer from "nodemailer";

const emailVerificationMailGenContent = (username, verificationUrl) => {
  return {
    body: {
      name: username,
      intro: "welcome to our App! we are excited to have you onboard.",
      action: {
        instruction:
          "to verify your email please click on the following button",
        button: {
          color: "#13a747",
          text: "verify your email",
          link: verificationUrl,
        },
      },
    },
    outro:
      "Need help, or have questions? Just reply to this email, we'd love to help.",
  };
};

const forgotPasswordMailGenContent = (username, verificationUrl) => {
  return {
    body: {
      name: username,
      intro: "welcome nigga, ayyo nigga i got ya back pall.",
      action: {
        instruction:
          "take this lil gift from me homie, click and see the cheap ass magic",
        button: {
          color: "#13a747",
          text: "forgot password",
          link: verificationUrl,
        },
      },
    },
    outro:
      "Need help, or have questions? Just reply to this email, we'd love to help.",
  };
};

const sendEmail = async (options) => {
  const mailGenerator = new Mailgen({
    theme: "default",
    product: {
      name: "Task Manager",
      link: "https://taskmanagerlink.com",
    },
  });

  const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent);

  const emailHtml = mailGenerator.generate(options.mailgenContent);

  const transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT,
    auth: {
      user: process.env.MAILTRAP_SMTP_USER,
      pass: process.env.MAILTRAP_SMTP_PASS,
    },
  });

  const mail = {
    from: "mail.taskmanagerlink@example.com",
    to: options.email,
    subject: options.subject,
    text: emailTextual,
    html: emailHtml,
  };

  try {
    await transporter.sendMail(mail);
  } catch (err) {
    console.error("Email services failed silently");
    console.error("Error:", err);
  }
};

export {
  emailVerificationMailGenContent,
  forgotPasswordMailGenContent,
  sendEmail,
};
