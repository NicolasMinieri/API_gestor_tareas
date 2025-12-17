//importamos todas las consultas de base de datos
const db = require('../db/db_consult');
const path = require("path");

const addtask = async(req,res)=>{
    
    //aca en este endpoint, el servidor intenta agregar una tarea a la base de datos
    try {
        const addtaskquery = await db.add_task_bd(req.body.nombre_tarea, req.body.descripcion_tarea, req.body.fecha_tarea, req.user.userID);
        res.status(200).json({result : "Se cargo con exito"});
    } catch (error) {

        res.status(500).json({result : "hubo un error al cargar"}); 
    }
}
        


const taskConsultUpdate = async(req,res)=>{
    
    try {
        
        //consultamos a la abse de datos
        const consult_task = await db.get_tasks_db(req.user.userID);
        //enviamos el json al cliente y enviamos el status
        res.status(200).json(consult_task);

    } catch (error) {
        res.status(500);
    }

};

const taskDelete = async(req,res)=>{
    try {
        console.log(req.params.id_task);
        const delete_task = await db.delete_task_bd(req.params.id_task, req.user.userID);
        
        //esto me salvo para encontrar el error que sucedia cuando la lista se vaciaba
        /*
        if (delete_task[0].affectedRows == 1) {
            console.log("se borro la tarea con id: "+req.body.id_task);
        } else {
            console.log("NOOOOOOO SE borro la tarea con id: "+req.body.id_task);
        }
        */
        
        res.status(200).end();
        
    } catch (error) {
        console.log(error);
        res.status(500).end();
    }
};


const resetAutoincrement = async(req,res) => {
    try {

        const result = await db.reset_autoincrement();
        res.status(200).end();
    } catch (error) {
        res.status(500).end();
    }
    
};


const editTaskDates = async(req,res)=>{
    try {
        console.log("editando datos");

        const result = await db.edit_task_bd(req.body.name_task, req.body.description_task, req.body.date_task, req.body.id, req.user.userID);
        res.status(200).end();
    } catch (error) {
        console.log(error);
        res.status(500).end();
    }
};

//aca van a ir las funciones para devolver el dom

const return_img_task_decoration = (req, res)=>{
    res.sendFile(path.join(__dirname, '..', '..','private','img_home','task_icon.png'));
};

const return_home_html = (req,res)=>{
    res.sendFile(path.join(__dirname, '..', '..','private','index.html'));
};

const return_home_css = (req,res)=>{
    res.sendFile(path.join(__dirname, '..', '..','private','css_home','style.css'));
};

const return_home_css_section_task = (req,res)=>{
    res.sendFile(path.join(__dirname, '..', '..','private','css_home','section_task_add.css'));
};

const return_home_css_normalize = (req,res)=>{
    res.sendFile(path.join(__dirname, '..', '..','private','css_home','normalize.css'));
};

const return_home_css_modal = (req,res)=>{
    res.sendFile(path.join(__dirname, '..', '..','private','css_home','modal_edit_task_style.css'));
};

const return_home_script_home = (req,res)=>{
    res.sendFile(path.join(__dirname, '..', '..','private','scripts_home','main_home_tasks.js'));
};

const return_home_script_clases = (req,res)=>{
    res.sendFile(path.join(__dirname, '..', '..','private','scripts_home','clases_home_tasks.js'));
};

module.exports = {
    addtask,
    taskDelete,
    taskConsultUpdate,
    resetAutoincrement,
    editTaskDates,
    return_home_html,
    return_home_css,
    return_home_css_section_task,
    return_home_css_normalize,
    return_home_css_modal,
    return_home_script_home,
    return_home_script_clases,
    return_img_task_decoration
}