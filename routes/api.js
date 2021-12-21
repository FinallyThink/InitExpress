var express = require('express');
var router = express.Router();
var  {DB} = require("../moudle");
var FS = require('../plugin/fs');
const path = require('path');
const markdown = require( "markdown" ).markdown;

/* post users listing. */
router.post('/article/index',function(req,res){
    const db = new DB();
    const sql = "SELECT * FROM article WHERE isuse = 1";
     db.query(sql,(msg)=>{
       res.json(msg);
     });
});

router.post('/article/:name',function(req,res){
  const filePath = path.resolve("./public/md/" + req.params.name);
  const fs = new FS(filePath);
  fs.read((data)=>{
     data.data = markdown.toHTML(data.data);
     res.json(data);});

})

module.exports = router;
