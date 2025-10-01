var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res) {
  // 检查 URL 是否包含 "http" 字符串
  if (req.originalUrl.indexOf("http") === 0) {
    res.sendStatus(404); // 返回 404
  } else {
    res.render('index.html'); // 渲染首页
  }
});


module.exports = router;
