var express = require('express');
var router = express.Router();
var path = require('path');
var FS = require('../plugin/fs');
const {getArticleList} = require('../DB/DB.js')
/* GET home page. */
router.get('/', function(req, res, next) {
  if(!req.originalUrl.indexOf("http")){
    res.sendStatus(404);
  }else{
  res.render('index.html');
  }
});
router.post('/post/getArticleList', function(req, res, next) {
      getArticleList((err,results)=>{
      if(err){
        res.json({status:0,errMsg:err});
      }else{
        res.json(results);
      }});

});

router.post('/post/selfIntroduction',function(req,res){
  const filePath =  path.resolve("./public/txt/self-introduction.txt");
  const file = new FS(filePath);
  file.read((data)=>{
    res.json(data);
  })
});


module.exports = router;
