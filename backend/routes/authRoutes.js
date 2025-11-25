const { Router } = require('express')
const { signupPost, loginPost} = require('../controllers/authControllers.js');

const authRoutes = Router();

authRoutes.post('/signup', signupPost);
authRoutes.post('/login', loginPost);

module.exports = authRoutes;