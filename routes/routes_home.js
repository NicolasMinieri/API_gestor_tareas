const express = require("express");
const router = express.Router();
//importamos las funciones controlador de tareas
const controller_task = require("../controllers/controller_home.js");

//aca acargamos el dom y, sus estilos y los js
//aca cargamos el dom
router.get('/home',controller_task.return_home_html);
router.get('/css/style.css',controller_task.return_home_css);
router.get('/css/section_task_add.css',controller_task.return_home_css_section_task);
router.get('/css/normalize.css',controller_task.return_home_css_normalize);
router.get('/css/modal_edit_task_style.css',controller_task.return_home_css_modal);
router.get('/img_home/task_icon.png',controller_task.return_img_task_decoration);

//aca cargamos los scripts del dom
router.get('/scripts_home/main_home_tasks.js',controller_task.return_home_script_home);
router.get('/scripts_home/clases_home_tasks.js',controller_task.return_home_script_clases);

//ruta para crear una tarea
router.post('/addtask', controller_task.addtask);
//consultar las tareas existentes
router.get('/taskConsultUpdate', controller_task.taskConsultUpdate);
//borramos una tarea
router.delete('/taskDelete/:id_task',controller_task.taskDelete);
//resetamos el autoincrement
router.post("/resetAutoincrement",controller_task.resetAutoincrement);
//editamos una tarea
router.put("/editTaskDates", controller_task.editTaskDates);

//exportamos las rutas
module.exports = router;