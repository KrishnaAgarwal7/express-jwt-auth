const { Router } = require('express')
const routers = Router();
const authController = require('../controllers/authController')
routers.get('/signup' , authController.signup_get);
routers.get('/login' , authController.login_get);
routers.post('/signup' , authController.signup_post);
routers.post('/login' , authController.login_post);
routers.get('/logout' , authController.logout_get)

module.exports = routers;