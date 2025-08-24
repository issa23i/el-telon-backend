require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const recaptchaRouter = require("./routes/recaptcha.route");

const mailRouter = require("./routes/mail.route");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.use("/api/recaptcha", recaptchaRouter);
app.use("/api/mail", mailRouter);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
