require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;
const PORT = process.env.PORT || 5001;
const EMAIL_USER=process.env.EMAIL_USER;
const GOOGLE_APP_PASSWORD=process.env.GOOGLE_APP_PASSWORD;
const JWT_SECRET=process.env.JWT_SECRET || 'cyrus'

module.exports = {
  MONGODB_URI,
  PORT,
  EMAIL_USER,
  GOOGLE_APP_PASSWORD,
  JWT_SECRET


};