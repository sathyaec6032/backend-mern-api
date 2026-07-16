const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
dotenv.config();

console.log(process.env.EMAIL);
console.log(process.env.EMAIL_PASSWORD);


const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  requireTLS: true,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASSWORD,
  },
});

module.exports = transporter;
