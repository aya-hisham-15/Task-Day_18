const express = require('express');
const router = express.Router()
const { register } = require('../controllers/Auth/registerController')
const { login } = require('../controllers/Auth/loginController')
const { sendOtp } = require('../controllers/Auth/otpController')
const { newPassword } = require('../controllers/Auth/newPassController')

router.post('/register', register)
router.post('/login', login)
router.post('/send-otp', sendOtp)
router.post('/new-pass', newPassword)

module.exports = router