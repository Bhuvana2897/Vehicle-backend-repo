const express = require('express');
const { register, login, logout } = require('../controllers/authController');
const authRouter = express.Router();
const { getMe } = require('../controllers/authController');
const { isAuthenticated } = require('../middlewares/auth');

//public routes

authRouter.post('/register',register);
authRouter.post('/login',login);

//protected routes
authRouter.get('/getMe',isAuthenticated,getMe);
authRouter.post('/logout',isAuthenticated,logout); 

 module.exports = authRouter;
