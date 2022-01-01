var mysql = require('mysql2');

var connection = connect();
var timer;

function connect(){
    if(!(connection === undefined || connection === null)){
        connection.destroy();
        connection = null;
    }
    console.log("连接中");
    return  mysql.createConnection({
        host: 'localhost',

    });
}

clearInterval(timer);
timer = setTimeout(() => {
    connection.ping((err)=>{
        console.log('ping error: ' + JSON.stringify(err));
    })  
}, 3000);

// 如果数据连接出错，则重新连接
function handleError(err) {
    console.log("handleError",err.stack || err);
    connect();
}

connection.connect((err)=>{
    if(err){
        console.log("err when connecrting to DB ,reConnecting",err);
        connection = connect();
    }
})

connection.on("error",handleError);
connection.on("ETIMEDOUT",handleError);


module.exports = connection;

