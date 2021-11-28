var mysql = require('mysql2');

var connection = mysql.createConnection({

});

connection.connect(err=>{
    if(err) console.log(err);
    else
    console.log('mysql conncted')
});

var sql = 'SELECT * FROM article';

console.time("数据库");
connection.query(sql,function(err,result){
    if(err){
        console.log(err.message);
        return;
    }
    console.log(result);
    console.timeEnd("数据库");
}) 


connection.end();