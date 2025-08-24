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
        secure: parseInt(process.env.SMTP_PORT, 10) === 465, // true para 465, false para 587
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    } else {
      // Configuración para desarrollo con Ethereal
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

    // Enviar el correo
    const info = await transporter.sendMail({
      from: '"Web El Telón" <no-reply@eltelon.es>',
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

    // Respuesta
    if (process.env.NODE_ENV === "production") {
      res.json({ ok: true, message: "Correo enviado correctamente" });
    } else {
      // En desarrollo, devolvemos también el enlace de vista previa
      const previewUrl = nodemailer.getTestMessageUrl(info);
      console.log("Vista previa del mensaje:", previewUrl);
      res.json({ ok: true, previewUrl });
    }
  } catch (error) {
    console.error("Error enviando correo:", error);
    res.status(500).json({ ok: false, error: "Error enviando correo" });
  }
});

module.exports = router;
