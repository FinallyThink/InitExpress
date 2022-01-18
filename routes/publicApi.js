var express = require('express');
var router = express.Router();
// var path = require('path');
const {getIndexRecommend,getArticleRecommend} = require('../DB/DB.js')

router.post('/indexRecommend',function(req,res){
    getIndexRecommend((err,results)=>{
        if(err){
            res.sendStatus(500);
        }
        res.json(results);
    })
});

router.post('/articleRecommend',function(req,res){
    getArticleRecommend((err,results)=>{
        if(err){
            res.sendStatus(500);
        }
        res.json(results);
    })
});


module.exports = router;