const  connect  = require("./config.js");


module.exports = {
    getArticleList(callback){
        const sql = "SELECT * FROM article WHERE isuse = 1 LIMIT 8";
        connect.query(sql,callback);      
    },
    getIndexRecommend(callback){
        const sql = "SELECT * FROM article WHERE isuse = 1 LIMIT 5";
        connect.query(sql,callback);      
    },
    getArticleRecommend(callback){
        const sql = "SELECT * FROM article WHERE isuse = 1 LIMIT 5";
        connect.query(sql,callback);      
    }
};


// class DB{
//     constructor(arg,sqlFun){
//         this.arg = arg;
//         this.sqlString = sqlFun?sqlFun:sqlString;
//     }
//     query(sql,callback){
//         var result;
//          //对sql的信息进行检验
//          sql = this.sqlString(sql);
//          connect.query(sql,(err,results)=>{
//              if(err){
//                 result =  {status:0,errMsg:err};

//              }else{
//                 result = {status:1,data:results}
//              }
//              callback(result);
//          })
//     }

