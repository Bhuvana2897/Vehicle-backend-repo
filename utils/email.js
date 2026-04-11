const nodemailer = require('nodemailer');
const {EMAIL_USER,GOOGLE_APP_PASSWORD} = process.env;

//create transporter

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});

const sendEmail = async (to,subject,text) => {
  const mailOptions = {
    from :EMAIL_USER,
    to,
    subject,
    text
  }
  const info = await transporter.sendMail(mailOptions);
  console.log('Email sent:'+ info.response);
}
module.exports = sendEmail;