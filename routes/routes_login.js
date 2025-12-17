
const express = require("express");
const router = express.Router();
const controller_login_sources = require("../controllers/controller_login_sources.js");
const controller_login_data = require("../controllers/controller_login_data.js");

//estilos e imagenes de la pagina
router.get('/login',controller_login_sources.login_page_html);
router.get('/css/style_login_page.css',controller_login_sources.login_page_css);
router.get('/css/normalize_login.css',controller_login_sources.login_page_normalize);
router.get('/img/background_login.jpg',controller_login_sources.login_page_background_img);
router.get('/css/style_register_form.css',controller_login_sources.login_page_style_register_form);

//scripts de la pagina
router.get('/scripts_login_page/main_clases_page.js',controller_login_sources.login_page_script_main_class);
router.get('/scripts_login_page/main_login_page.js',controller_login_sources.login_page_script_main);

//gestion datos de la pagina
router.post('/login/send_login',controller_login_data.validate_login);
router.post('/login/register', controller_login_data.register);



module.exports = router;