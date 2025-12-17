const { db } = require('./db.js');


//funcion para crear una cuenta en la base de datos

const creaete_account = async (email, user, password) => {
    try {
        const [result] = await db.query("INSERT INTO cuentas(email, usuario, contraseña, rol) VALUES (?,?,?,?)", [email, user, password,"user"]);
        return result;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

const login_account = async (email, password) => {
    try {
        const [result] = await db.query("SELECT * FROM cuentas WHERE cuentas.email = ?;", [email]);
        return result;
    } catch (error) {
        throw error;
    }
};



const get_tasks_db = async (params) => {
    
    try {
        const [result] = await db.query("SELECT * FROM cuentas INNER JOIN cuentas_tareas ON cuentas.id_cuenta = cuentas_tareas.id_cuenta WHERE cuentas.id_cuenta = ?;",[params]);
        //consultaBD devuelve un array con metadatos y losdatos consultados, nosotros queremos lso datos consultados asi que le ponemos [0]
        return result;

    } catch (error) {
        console.log(error);
    }
    
    
}


//funcion para agregar una tarea a la abse de datos

const add_task_bd = async(nombre_tarea, descripcion_tarea, fecha_tarea, id_user) => {
    try {
        
        const [result] = await db.query("INSERT INTO cuentas_tareas (nombre_tarea, descripcion_tarea, fecha_cumplimiento_tarea, id_cuenta, notified) VALUES (?,?,?,?,false);", [nombre_tarea, descripcion_tarea, fecha_tarea, id_user]);
        return result;
    } catch (error) {
        console.log(error);
        throw error;
    }
}


const delete_task_bd = async (id, id_user) => {
    
    try {

        const retorno = await db.query("DELETE FROM cuentas_tareas WHERE id_tarea = ? && cuentas_tareas.id_cuenta = ?;",[id, id_user]);
        return retorno;
    } catch (error) {
        throw error;
    }

}

const reset_autoincrement = async () => {
    
    try {
        
        const result = await db.query("ALTER TABLE cuentas_tareas auto_increment = 1;");
        return result;
    } catch (error) {
        console.log(error);
    }

}

const edit_task_bd = async (name_task,description_task, date_task, id_task, id_user) => {
    
    try {
        
        const [result] = await db.query("UPDATE cuentas_tareas SET nombre_tarea = ?, descripcion_tarea = ?, fecha_cumplimiento_tarea = ? WHERE id_tarea = ? && cuentas_tareas.id_cuenta = ?;",[name_task, description_task, date_task, id_task, id_user]);
        return result;
    } catch (error) {
        throw error;
    }

}

const get_all_tasks = async() => {
    try {
        /*
        const [result] = await db.query("SELECT * FROM cuentas INNER JOIN cuentas_tareas ON cuentas.id_cuenta = cuentas_tareas.id_cuenta;");
        */
        const [result] = await db.query("SELECT * FROM cuentas_tareas;");
        return result;
    } catch (error) {
        throw(error);
    }
}

const get_task_correspondent_email = async (id_task) => {
    try {
        const [result] = await db.query('SELECT cuentas.email FROM cuentas INNER JOIN cuentas_tareas ON cuentas.id_cuenta = cuentas_tareas.id_cuenta WHERE cuentas_tareas.id_tarea = ?',[id_task]);
        //retorna el unico elemento que devuelve en este array
        return result[0];
    } catch (error) {
        throw(error);
    }
}

const change_boolean_notified = async (id_task, boolean) => {
    try {
        const [result] = await db.query('UPDATE cuentas_tareas SET cuentas_tareas.notified = ? WHERE id_tarea = ?;',[boolean, id_task]);
        return result
    } catch (error) {
        console.log("ERROR: "+error);
    }
}


module.exports = {
    add_task_bd,
    get_tasks_db,
    delete_task_bd,
    reset_autoincrement,
    edit_task_bd,
    creaete_account,
    login_account,
    get_all_tasks,
    get_task_correspondent_email,
    change_boolean_notified
};