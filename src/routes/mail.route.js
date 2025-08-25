const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

router.post("/", async (req, res) => {
  try {
    let transporter;

    if (process.env.NODE_ENV === "production") {
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT, 10),
        secure: parseInt(process.env.SMTP_PORT, 10) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    } else {
      //Usando configuración de desarrollo (Ethereal)
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    }

    // Enviando correo
    const info = await transporter.sendMail({
      from: '"Web El Telón" <secretaria@eltelon.es>',
      to: "info@eltelon.es",
      subject: "Nuevo mensaje desde el formulario",
      html: `
        <p><strong>Nombre:</strong> ${req.body.nombre}</p>
        <p><strong>Apellido 1:</strong> ${req.body.apellido1}</p>
        <p><strong>Apellido 2:</strong> ${req.body.apellido2 || ""}</p>
        <p><strong>Teléfono:</strong> ${req.body.telefono}</p>
        <p><strong>Mensaje:</strong> ${req.body.mensaje}</p>
      `,
    });

    console.log("Correo enviado:", info);
    res.json({ ok: true, message: "Correo enviado correctamente" });
  } catch (error) {
    console.error("Error enviando correo:", error);
    res.status(500).json({ ok: false, error: "Error enviando correo" });
  }
});

module.exports = router;
