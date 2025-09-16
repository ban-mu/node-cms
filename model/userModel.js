const mongoose = require('mongoose')
const md5 = require('md5')

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true, // 唯一索引（自动创建索引）
  },
  email: {
    type: String,
    required: true,
    index: true // 普通索引
  },
  password: {
    type: String,
    required: true,
    set: (val) => md5(val),
    select: false,
  },
  phone: {
    type: String,
    required: true
  },
  image: {
    type: String,
    default: null
  }, 
  createAt: {
    type: Date,
    default: Date.now()
  },
  updateAt: {
    type: Date,
    default: Date.now()
  },
})

userSchema.post('save', function(doc, next) {
  console.log('用户保存成功:', doc);
  next();
});

module.exports = userSchema
