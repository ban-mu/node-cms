const express = require('express')
const router = express.Router()
const { verfiyToken } = require('../util/jwt')

const userController = require('../controller/userController');
const validator = require('../middleware/validator/userValidator')

router
.post('/registers', validator.register, userController.register)
.post('/logins', userController.login)
.get('/lists', verfiyToken, userController.list)
.delete('/', userController.delete)

module.exports = router