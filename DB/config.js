var mysql = require('mysql2');
const hostSet = require("./hostSet");

var connection = connect();
var timer;

function connect(){
    if(!(connection === undefined || connection === null)){
        connection.destroy();
        connection = null;
    }

    clearInterval(timer);
    timer = setInterval(() => {
        connection.ping((err)=>{
            if(err){
            console.log('ping error: ' + JSON.stringify(err));
            }else{
            console.log('ping successful');
            }
        })  
    }, 3600000);
    return  mysql.createConnection(hostSet);
}



// 如果数据连接出错，则重新连接
function handleError(err) {
    console.log("handleError",err.stack || err," reConnecting");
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

