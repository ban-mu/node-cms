const fs = require('fs')
const { promisify } = require('util')
const rename = promisify(fs.rename)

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
  res.send(req.user)
}

exports.update = async (req, res) => {
  const updateData = await User.findByIdAndUpdate(req.user._id, req.body, { new: true })
  res.send(updateData)
}

exports.headimg = async (req, res) => {
  const file = req.file;
  const fileArr = file.originalname.split('.');
  const fileType = fileArr[fileArr.length - 1]
  try {
    await rename(
      './public/' + file.filename,
      './public/' + file.filename + '.' + fileType
    )
    res.status(201).json({msg: '上传成功', filepath: file.filename + '.' + fileType})
  } catch (error) {
    res.status(500).json({err: error})
  }
}

exports.delete = async (req, res) => {
  res.send('/user-delete')
}