var express = require('express');
var router = express.Router();
/* GET home page. */
router.get('/', function(req, res) {
  if(!req.originalUrl.indexOf("http")){
    res.sendStatus(404);
  }else{
  res.render('index.html');
  }
});


module.exports = router;
