const mongoose = require('mongoose')

const { mongoPath } = require('../config/config.default')

async function main() {
  await mongoose.connect(mongoPath)
}

main()
.then(() => {
  console.log('mogngo链接成功')
})
.catch((err) => {
  console.log(err)
  console.log('mogngo链接失败')
})

module.exports = {
  User:mongoose.model('Users', require('./userModel'))
}
