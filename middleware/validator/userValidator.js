const { body } = require('express-validator')
const { User } = require('../../model/index')

const validate = require('./errorBack')

module.exports.register = validate([
  body('username')
  .notEmpty().withMessage('用户名不能为空')
  .isLength({min:3}).withMessage('用户名长度不能小于3')
])

module.exports.login = validate([
  body('email')
    .notEmpty().withMessage('邮箱不能为空').bail(),
  body('password')
    .notEmpty().withMessage('密码不能为空').bail()
])

module.exports.update = validate([
  body('email')
    .notEmpty().withMessage('邮箱不能为空').bail()
    .custom(async val => {
      const emailValidate = await User.findOne({ email: val })
      if (emailValidate) {
        return Promise.reject('邮箱已经被注册')
      }
    }).bail(),
])
