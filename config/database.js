let mysql = require('mysql')

let connection = mysql.createConnection({
    host : 'localhost',
    user : 'pengurus',
    password: '123456',
    database: 'pengurus'
})

connection.connect(function(error){
    if(!!error) {
        console.log(error)
    } else {
        console.log('Connection Successfully')
    }
})

module.exports = connection