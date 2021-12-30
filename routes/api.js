var express = require('express');
var path = require('path');
var FS = require('../plugin/fs');
var router = express.Router();

router.get('/',function(req,res){

     const filePath =  path.resolve("./public/txt/self-introduction.txt");
     
     const file = new FS(filePath);
     file.read((data)=>{
      res.json(data);
    })
  });
  


module.exports = router;
