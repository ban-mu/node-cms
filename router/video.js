const express = require('express')
const router = express.Router()
const controller = require('../controller/videoController')

router.get('/lists', controller.list)

module.exports = router