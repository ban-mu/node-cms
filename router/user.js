const express = require('express')
const router = express.Router()
const { verfiyToken } = require('../util/jwt')

const userController = require('../controller/userController');
const validator = require('../middleware/validator/userValidator')

const multer = require('multer')
const upload = multer({dest: 'public/'})

router
.post('/registers', validator.register, userController.register)
.post('/logins', userController.login)
.get('/lists', verfiyToken, userController.list)
.put('/', verfiyToken, validator.update, userController.update)
.post('/headimg', verfiyToken, upload.single('headimg'), userController.headimg)
.delete('/', userController.delete)

module.exports = router