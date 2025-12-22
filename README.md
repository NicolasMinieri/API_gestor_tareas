# 📌 Gestor de Tareas – API REST

API REST desarrollada con Node.js y Express para la gestión de tareas.
El proyecto fue creado como práctica de desarrollo backend, aplicando conceptos de rutas, controladores y estructura de proyectos.

Forma parte de mis proyectos personales mientras curso la Tecnicatura en Programación en la UTN y busco mi primera oportunidad en IT.

## 🚀 Funcionalidades

-Crear tareas

-Listar tareas

-Obtener tarea por ID

-Actualizar tareas

-Eliminar tareas

-Persistencia de datos (MySQL)

## 🔗 Endpoints principales
| Método | Endpoint            | Descripción                         |
|-------|---------------------|-------------------------------------|
| GET   | /taskConsultUpdate  | Obtener tareas de un usuario        |
| GET   | /tasks/:id          | Obtener tarea por ID                |
| POST  | /addtask            | Crear tarea                         |
| PUT   | /editTaskDates      | Editar una tarea                    |
| DELETE| /taskDelete/:id_task| Eliminar tarea                      |

## 🔗 Endpoints Auth
| Método | Endpoint            | Descripción                         |
|-------|---------------------|-------------------------------------|
| POST  | /login/send_login   | Autenticacion y generación de JWT   |
| PUT   | /login/register     | Registrar un usuario                |