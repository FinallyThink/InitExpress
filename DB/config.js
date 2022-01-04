var mysql = require('mysql2');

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
    return  mysql.createConnection({
        host: '118.25.109.192',
        user: 'molish',
        password: 'waMoLiSha1@#',
        database: 'MyStation',
        port: 5279
    });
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

