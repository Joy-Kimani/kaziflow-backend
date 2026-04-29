import { getDbPool } from "../database/configDb.js";

interface Task {
  id: string;
  document_id: string;
  created_by: string;
  title: string;
  description: string;
  assigned_to: string;
  status: string;
  due_date: string;
  created_at: string;
  updated_at: string;
}

// create a task
export const createTaskService = async (task: Omit<Task, "id" | "created_at" | "updated_at">) => {
  const db = getDbPool();
  const result = await db.query(
    `INSERT INTO tasks (document_id, created_by, title, description, assigned_to, status, due_date)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id`,
    [task.document_id,task.created_by,task.title,task.description,task.assigned_to,task.status,task.due_date]
  );
  return result.rows[0].id;
};

// list tasks for a document
export const listTasksService = async (document_id: string): Promise<Task[] | null> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT * FROM tasks WHERE document_id = $1`,
    [document_id]
  );
  return result.rows;
};

// get all tasks assigned to or created by a user
export const getTasksUserService = async (user_id: string): Promise<Task[] | null> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT * FROM tasks
     WHERE assigned_to = $1 OR created_by = $1
     ORDER BY created_at DESC`,
    [user_id]
  );
  return result.rows;
};

// update a task
export const updateTaskService = async (id: string,updates: Partial<Omit<Task, "id" | "created_by" | "created_at" | "updated_at">>): Promise<Task | null> => {
  const db = getDbPool();

  const fields = Object.keys(updates) as (keyof typeof updates)[];
  if (fields.length === 0) return null;

  const setClauses = fields.map((field, i) => `${field} = $${i + 1}`).join(", ");
  const values = fields.map((field) => updates[field]);

  const result = await db.query(
    `UPDATE tasks
     SET ${setClauses}, updated_at = NOW()
     WHERE id = $${fields.length + 1}
     RETURNING *`,
    [...values, id]
  );

  return result.rows[0] ?? null;
};

// delete a task
export const deleteTaskService = async (id: string): Promise<boolean> => {
  const db = getDbPool();
  const result = await db.query(
    `DELETE FROM tasks WHERE id = $1 RETURNING id`,
    [id]
  );
  return (result.rows?.length ?? 0) > 0;
};