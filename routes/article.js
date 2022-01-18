var express = require('express');
var router = express.Router();
var FS = require('../plugin/fs');
const path = require('path');

/* post users listing. */
// router.get('/', function(req, res, next) {
//   res.render('article.html');
// });
// router.post('/index',function(req,res){

// });

router.post('/:name',function(req,res){
  const filePath = path.resolve("./public/md/" + req.params.name);
  const fs = new FS(filePath);
  fs.read((data)=>{
     res.json(data);});
})
router.get('/',function(req,res){
  if(req._parsedUrl.query.match(/.md$/)){
    res.render(res.render('index.html'));
  }else{
        
  }
});

module.exports = router;
