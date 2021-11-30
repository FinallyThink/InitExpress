var mysql = require('mysql2');

var connection = mysql.createConnection({
    host: '118.25.109.192',
    user: 'molisha',
    password: 'lingmeng',
    database: 'MyStation',
});

module.exports = connection;


