const { User } = require('../model/index')
const { createToken } = require('../util/jwt')

exports.register = async (req, res) => {
  try {
    const userModel = new User(req.body)
    const dbBack = await userModel.save()
    const user = dbBack.toJSON()
    delete user.password
    res.status(201).json(user)
  } catch (err) {
    console.log(err.errorResponse)
    const error = err.errorResponse
    if (error.code === 11000) {
      res.status(400).json({
        msg: `${error.keyValue.username}已被占用，请更换`
      })
    } else {
      res.status(500).json({ msg: error.errmsg });
    }
  }
}

exports.login = async (req, res) => {
  // 客户端数据验证
  // 连接数据库查询
  const formInfo = req.body
  // 根据索引去查
  const dbBack = await User.findOne(formInfo)
  if (!dbBack) {
    res.status(501).json({msg: '账户或密码错误'})
  }
  const jsonDB = dbBack.toJSON()
  jsonDB.token = await createToken(jsonDB)
  res.status(200).json(jsonDB)
}

exports.list = async (req, res) => {
  console.log(req.body)
  res.send('/user-list')
}

exports.delete = async (req, res) => {
  console.log(req.method)
  res.send('/user-delete')
}