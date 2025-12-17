
const cron = require('node-cron');
const { get_all_tasks,get_task_correspondent_email,change_boolean_notified } = require('../db/db_consult');
const { enviarMail } = require('../task_manager/mail_send');

cron.schedule('*/5 * * * * *', async() => {
  
  
  
  try {
    
    const result = await get_all_tasks();
    /*Recorremos el array de objetos que contienen todas las tareas de la base de datos*/
    for (let index = 0; index < result.length; index++) {
      const element = result[index];

      
      

      // funcion para retornar fecha
      function soloFecha(date) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
      }
      
      
      try {
        
        if (element.notified == 0) {
          
          const fTarea = soloFecha(new Date(element.fecha_cumplimiento_tarea));
          const fHoy = soloFecha(new Date());
          
          if (fTarea <= fHoy) {
            console.log("enviando correo......");
            //traemos el mail correspondiente a la tarea mediante su id
            const email = await get_task_correspondent_email(element.id_tarea);
          
            //enviamos un mail a ese mail correspondiente diciendo que su tarea se vence
            try {
              const resultMail = await enviarMail(email.email, "Tu tarea "+element.nombre_tarea+" se vence hoy", "Descripcion de tarea "+element.descripcion_tarea);
              console.log("correo enviadooo")
              change_boolean_notified(element.id_tarea, true);
            } catch (error) {
              console.log("ERROR AL ENVIAR CORREO");
            }
            
          } else {
            console.log('TAREA NO SE VENCE HOY');
          }
        }
        
      } catch (error) {
        //en el caso de que tire un error al querer entrar en un objeto que no existe, esto pasa cuando hay tareas que no estan asignadas a una cuenta
        console.log("ERROR: Ocurrio un error");
      }
    }
    
  } catch (error) {
    console.log(error);
  }
});
