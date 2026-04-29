import { Hono } from "hono";
import * as taskControllers from "./task.controller.js";

const taskRoutes = new Hono();

//create a task
taskRoutes.post("/tasks", taskControllers.createTaskController);
//list all tasks
taskRoutes.get("/tasks/:document_id", taskControllers.listTasksController);
//get tasks for a user
taskRoutes.get("/tasks/mine/:user_id", taskControllers.getTasksUserController);
//update tasks
taskRoutes.put("/tasks/:id", taskControllers.updateTaskController);
//delete a task
taskRoutes.delete("/tasks/:id", taskControllers.deleteTaskController);

export default taskRoutes;