import type { Context } from 'hono';
import * as tasksService from './task.service.js';

// create a task
export const createTaskController = async (c: Context) => {
  try {
    const user = c.user;
    if (!user) return c.json({ error: "Unauthorized" }, 401);

    const body = await c.req.json();
    const { document_id, title, description, assigned_to, status, due_date } = body;

    if (!document_id || !title || !description || !assigned_to || !status || !due_date) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const taskId = await tasksService.createTaskService({document_id,created_by: user.user_id,title,description,assigned_to,status,due_date,});

    return c.json({ id: taskId }, 201);
  } catch (error) {
    return c.json({ error: "Failed to create task" }, 500);
  }
};

// list tasks for a document
export const listTasksController = async (c: Context) => {
  try {
    const document_id = c.req.param("document_id");
    if (!document_id) return c.json({ error: "Document ID is required" }, 400);

    const tasks = await tasksService.listTasksService(document_id);
    return c.json(tasks);
  } catch (error) {
    return c.json({ error: "Failed to list tasks" }, 500);
  }
};

// get all tasks for a user
export const getTasksUserController = async (c: Context) => {
  try {
    const user = c.user;
    if (!user) return c.json({ error: "Unauthorized" }, 401);

    const tasks = await tasksService.getTasksUserService(user.user_id);
    return c.json(tasks);
  } catch (error) {
    return c.json({ error: "Failed to get user tasks" }, 500);
  }
};

// update a task
export const updateTaskController = async (c: Context) => {
  try {
    const id = c.req.param("id");
    if (!id) return c.json({ error: "Task ID is required" }, 400);

    const body = await c.req.json();
    const { title, description, assigned_to, status, due_date } = body;

    if (!title && !description && !assigned_to && !status && !due_date) {
      return c.json({ error: "No fields provided to update" }, 400);
    }

    const updated = await tasksService.updateTaskService(id, {
      ...(title && { title }),
      ...(description && { description }),
      ...(assigned_to && { assigned_to }),
      ...(status && { status }),
      ...(due_date && { due_date }),
    });

    if (!updated) return c.json({ error: "Task not found" }, 404);

    return c.json({ message: "Task updated successfully" });
  } catch (error) {
    return c.json({ error: "Failed to update task" }, 500);
  }
};

// delete a task
export const deleteTaskController = async (c: Context) => {
  try {
    const id = c.req.param("id");
    if (!id) return c.json({ error: "Task ID is required" }, 400);

    const deleted = await tasksService.deleteTaskService(id);
    if (!deleted) return c.json({ error: "Task not found" }, 404);

    return c.json({ message: "Task deleted successfully" });
  } catch (error) {
    return c.json({ error: "Failed to delete task" }, 500);
  }
};