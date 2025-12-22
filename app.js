const cors = require("cors");
const path = require("path");
const express = require("express");
//importamos el ratelimit, es para limitar las peticones
const expressLimiterReq = require('express-rate-limit');


const limiter = expressLimiterReq.rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 100, // máximo 50 requests por minuto
  message: "muchas peticiones"
});




//configuramos variables de entorno, utilizamos el path join para ubciarnos en dirname y tirarle una carpeta para atras
const dotenv = require("dotenv").config({path: path.join(__dirname, './.env')});
//importamos express
const app = express();

//aca importamos las rutas que cremos del login
const routesLogin = require("./routes/routes_login.js");
//aca importamos las rutas que cremos del home
const routesHome = require("./routes/routes_home.js");



//importamos middlewares
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const bodyparser = require("body-parser");
//importamos los middlewares de mi carpeta middleware
const middlewares = require('./middlewares/validacion_jwt.js');

app.use(cors({
  origin: 'http://localhost:5173', // desde dónde aceptás peticiones
  credentials: true // 🔥 permite enviar cookies o cabeceras con credenciales
}));
app.use(limiter);
app.use(express.urlencoded({ extended : false}));
app.use(bodyparser.json());
app.use(morgan("dev"));
app.use(cookieParser());



//aca usamos las rutas ya creadas con sus funciones y todo funcionando del login
app.use(routesLogin);

//middleware creado por mi
app.use(middlewares.middleware_jwt);
//aca usamos las rutas ya creadas con sus   funciones y todo funcionando
app.use(routesHome);

require('./task_manager/task_manager.js');

app.listen(process.env.PORT, ()=>{
    console.log(`escuchando en ${process.env.PORT}`);
});
