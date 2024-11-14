var express = require('express');
var router = express.Router();
var path = require('path');
var fs = require('fs');
var mime = require('mime-types'); // 用于获取文件的 MIME 类型

/* GET home page. */
router.get('/', function(req, res) {
  // 检查 URL 是否包含 "http" 字符串
  if (req.originalUrl.indexOf("http") === 0) {
    res.sendStatus(404); // 返回 404
  } else {
    res.render('index.html'); // 渲染首页
  }
});

/* GET default file download */
router.get('/downLoad', function(req, res) {
  // 默认文件名
  var defaultFileName = 'test.mp4';  // 你可以根据需求修改文件名
  var filePath = path.join(__dirname, 'public', 'img', defaultFileName);

  // 检查文件是否存在
  fs.stat(filePath, function(err, stats) {
    if (err || !stats.isFile()) {
      return res.status(404).send('File not found'); // 如果文件不存在，返回 404 错误
    }

    // 获取文件的 MIME 类型
    var mimeType = mime.lookup(filePath) || 'application/octet-stream';

    // 设置下载响应头并发送文件
    res.setHeader('Content-Disposition', 'attachment; filename="' + defaultFileName + '"');
    res.setHeader('Content-Type', mimeType);
    
    var fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res); // 使用流式传输将文件发送给客户端
  });
});

module.exports = router;
