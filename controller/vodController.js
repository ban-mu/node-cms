

// 调用函数
// getVideoInfo('你的视频ID');




exports.getVod = async (req, res) => {
  console.log(req.method)
  res.send('/getVod')
}
