const express = require('express')
const router = express.Router()
const { register } = require('../controllers/registerController')
const { login } = require('../controllers/loginController')
const { sendOtp } = require('../controllers/otpController')
const { newPassword } = require('../controllers/newPassController')

router.post('/register', register)
router.post('/login', login)
router.post('/send-otp', sendOtp)
router.post('/new-pass', newPassword)

module.exports = router 