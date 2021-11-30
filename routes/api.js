var express = require('express');
var router = express.Router();
var  {DB} = require("../moudle")

/* post users listing. */
router.post('/article',function(req,res){
    const db = new DB();
    const sql = "SELECT * FROM article";
     db.query(sql,(msg)=>{
       console.log(msg);
       res.json(msg);
     });
})

module.exports = router;
