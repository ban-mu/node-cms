const jwt = require('jsonwebtoken')
const { promisify } = require('util')

const { uuid } = require('../config/config.default')

const tojwt = promisify(jwt.sign)
const verfiy = promisify(jwt.verify)

// JWT 配置
const JWT_SECRET = uuid; // 生产环境中应使用环境变量
const JWT_EXPIRES_IN = 60 * 60 * 24; // 令牌有效期

module.exports.createToken = async (userInfo) => {
  console.log(userInfo)
  return await tojwt(
    userInfo,
    JWT_SECRET,
    {
      expiresIn: JWT_EXPIRES_IN
    }
  )
}

module.exports.verfiyToken = async (req, res, next) => {
  // 从请求头获取令牌
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]
  if (!token) {
    res.status(401).json({msg: '请传入token'})
  }
  try {
    const userInfo = await verfiy(token, JWT_SECRET)
    req.user = userInfo
    next()
  } catch (err) {
    res.status(402).json({msg: '无效的token'})
  }
}