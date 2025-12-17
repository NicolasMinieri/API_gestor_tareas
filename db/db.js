
const mysql = require('mysql2/promise');

const db = mysql.createPool({
    host: process.env.DB_HOST, 
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    //esto es para que al fecha venga sin el horario y solamente traiga la fecha (--/--/--)
    dateStrings: true
});
//exportamos conexion a base de datos



module.exports = {db};

/*
db.query('SELECT * FROM cuentas', (error,result)=> {
    //manejamos error
    try {
        console.log(result);
    } catch (error) {
        console.log('hubo un error '+error);
    }

});
*/



