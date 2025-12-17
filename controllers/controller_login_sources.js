//controladores para devolver archivos pagina
const path = require("path");

const login_page_html = (req,res)=>{
    res.sendFile(path.join(__dirname,'..','..','public','login_page.html'));
};

const login_page_css = (req,res) =>{
    res.sendFile(path.join(__dirname,'..','..','public','css','style_login_page.css'));
};

const login_page_normalize = (req,res) =>{
    res.sendFile(path.join(__dirname,'..','..','public','css','normalize_login.css'));
};

const login_page_background_img = (req,res) =>{
    res.sendFile(path.join(__dirname,'..','..','public','img','background_login.jpg'));
};

const login_page_style_register_form = (req,res) =>{
    res.sendFile(path.join(__dirname,'..','..','public','css','style_register_form.css'));
};

const login_page_script_main_class = (req,res) =>{
    res.sendFile(path.join(__dirname,'..','..','public','scripts_login_page','main_clases_page.js'));
};

const login_page_script_main = (req,res) =>{
    res.sendFile(path.join(__dirname,'..','..','public','scripts_login_page','main_login_page.js'));
};


module.exports = {
    login_page_html,
    login_page_css,
    login_page_normalize,
    login_page_background_img,
    login_page_style_register_form,
    login_page_script_main_class,
    login_page_script_main
}