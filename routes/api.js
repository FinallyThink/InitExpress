var express = require('express');
var router = express.Router();
var  {DB} = require("../moudle");
var FS = require('../plugin/fs');
const path = require('path');
const markdown = require( "markdown" ).markdown;

/* post users listing. */
router.post('/article/index',function(req,res){
    const db = new DB();
    const sql = "SELECT * FROM article";
     db.query(sql,(msg)=>{
       res.json(msg);
     });
});

router.post('/article/:id',function(req,res){
  const filePath = path.resolve("./public/md/git.md");
  const fs = new FS(filePath);
  fs.read((data)=>{
     data.data = markdown.toHTML(data.data);
     res.json(data);});

})

module.exports = router;
