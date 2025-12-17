const jwt = require("jsonwebtoken"); 
//importamos todas las consultas de base de datos
const db = require('../db/db_consult');


const validate_login = async(req,res) => {
    try {
        //si algun campo se envio vacio no se ejecutara las acciones aca
        if (! (req.body.user != '' && req.body.password != '')) {
            return res.status(400).end();
        }
        //verificacion de login
        
        const db_response = await db.login_account(req.body.user);

        //validamos haber si el correo esta registrado
        if (db_response.length == 0) {
            return res.status(400).end();
        }

        //valdiamos contraseña
        if (req.body.password != db_response[0].contraseña) {
            return res.status(400).end();
        }

        //payload va a consultar estos datos a la base de datos tambien
        const payload = {
            userID: db_response[0].id_cuenta,
            username: db_response[0].usuario,
            rol: db_response[0].rol
        }
        //firmar token
        const token_auth = jwt.sign(payload, process.env.JWT_PASSWORD);
        
        //creamos cookieas para probar
        res.cookie("auth_token",token_auth,{
            maxAge:'1000000'
        });
        res.status(200).end();
    } catch (error) {
        console.log(error);
        res.status(500).end();
    };
}

const register = async(req,res)=>{
    try {
        
        //verificamos si los campos estan llenos
        
        if (req.body.user_register == '' || req.body.password_register == '' || req.body.password_register_repeat == '' || req.body.email_register == '') {
            return res.status(400).end();
        }
        //verificamos si la contraseña la puso igual
        if (req.body.password_register != req.body.password_register_repeat) {
            return res.status(400).end();
        }
        
        const db_response = await db.creaete_account(req.body.user_register, req.body.email_register, req.body.password_register);
        console.log(db_response);
        res.status(200).end();
    } catch (error) {
        res.status(500).end();
    }

};

module.exports = {
    validate_login,
    register
}