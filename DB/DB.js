const  connect  = require("./config.js");



function sqlString(sql){
    return sql;
}

class DB{
    constructor(arg,sqlFun){
        this.arg = arg;
        this.sqlString = sqlFun?sqlFun:sqlString;
    }
    query(sql,callback){
        var result;
         //对sql的信息进行检验
         sql = this.sqlString(sql);
         connect.query(sql,(err,results)=>{
             if(err){
                result =  {status:0,errMsg:err};

             }else{
                result = {status:1,data:results}
             }
             callback(result);
         })
    }
}

module.exports = DB;
