const jwt = require("jsonwebtoken");

/*function valdiate_token_jwt(params) {

    const middleware_jwt = (req,res,next) =>{

    };
}*/

const middleware_jwt = (req,res,next) =>{
    try {
        const token = req.cookies.auth_token;
        const token_decode = jwt.verify(token, process.env.JWT_PASSWORD);
        //podemos guardar datos en req.(variable) y usarle despues de este middleware
        req.user = token_decode;
        next();
    } catch (error) {
        //con esto redirigimos al login en el caso de que el token se modifico o no existe
        res.status(401).end();
    }
};

module.exports = {
    middleware_jwt
}