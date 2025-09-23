const express = require('express')
const cors = require('cors');
const morgan = require('morgan');

const router = require('./router/index')

const app = express() // 实例化

app.use(express.json()) // 解析客户端发来的json请求
app.use(express.urlencoded())
app.use(express.static('public')) // 静态资源的请求转发到public下面
app.use(cors()) // 服务器支持跨域的请求
app.use(morgan('dev')) // 记录日志
app.use('/api/v1', router) // 路由设置统一前缀


const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Run: http://127.0.0.1:${PORT}`)
})