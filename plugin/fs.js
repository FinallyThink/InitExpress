
const fs = require('fs');

class Fs {
    constructor(path){
        this.path = path;                                   //路径
        this.encoding ='utf8';   //读取字符集

    }
    read(callback){
        let data = '';
        const stream = fs.createReadStream(this.path,{encoding:this.encoding});
        stream.on('data',function(chunk){
            data += chunk
        });
        //读取完成后返回数据
        stream.on('end',()=>{
            const result ={
                status:1,
                data:data,
            }
            callback(result)
        });
        stream.on('error',function(err){
            const result ={
                status:0,
                data:err.stack,
            }
            console.log(result)
        })
    }
}

module.exports = Fs;