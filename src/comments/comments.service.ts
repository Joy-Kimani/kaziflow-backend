import { getDbPool } from "../database/configDb.js";

interface Comment {
  id: string;
  document_id: string;
  user_id: string;
  parent_id: string | null;
  content: string;
  anchor: Record<string, unknown> | null;
  resolved: boolean;
  created_at: string;
}

// create a comment
export const createCommentService = async (
  comment: Omit<Comment, "id" | "created_at" | "resolved">
) => {
  const db = getDbPool();
  const result = await db.query(
    `INSERT INTO comments (document_id, user_id, parent_id, content, anchor)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [
      comment.document_id,
      comment.user_id,
      comment.parent_id ?? null,
      comment.content,
      comment.anchor ? JSON.stringify(comment.anchor) : null,
    ]
  );
  return result.rows[0].id;
};

// get all comments for a document
export const getCommentsByDocumentService = async (
  document_id: string
): Promise<Comment[] | null> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT * FROM comments
     WHERE document_id = $1
     ORDER BY created_at ASC`,
    [document_id]
  );
  return result.rows;
};

// get replies for a comment (by parent_id)
export const getCommentRepliesService = async (
  parent_id: string
): Promise<Comment[] | null> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT * FROM comments
     WHERE parent_id = $1
     ORDER BY created_at ASC`,
    [parent_id]
  );
  return result.rows;
};

// get all comments by a user
export const getCommentsByUserService = async (
  user_id: string
): Promise<Comment[] | null> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT * FROM comments
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [user_id]
  );
  return result.rows;
};

// update a comment's content
export const updateCommentService = async (
  id: string,
  updates: Partial<Pick<Comment, "content" | "anchor">>
): Promise<Comment | null> => {
  const db = getDbPool();
  const fields = Object.keys(updates) as (keyof typeof updates)[];
  if (fields.length === 0) return null;

  const setClauses = fields.map((field, i) => `${field} = $${i + 1}`).join(", ");
  const values = fields.map((field) =>
    field === "anchor" && updates[field]
      ? JSON.stringify(updates[field])
      : updates[field]
  );

  const result = await db.query(
    `UPDATE comments
     SET ${setClauses}
     WHERE id = $${fields.length + 1}
     RETURNING *`,
    [...values, id]
  );
  return result.rows[0] ?? null;
};

// resolve or unresolve a comment
export const resolveCommentService = async (
  id: string,
  resolved: boolean
): Promise<Comment | null> => {
  const db = getDbPool();
  const result = await db.query(
    `UPDATE comments
     SET resolved = $1
     WHERE id = $2
     RETURNING *`,
    [resolved, id]
  );
  return result.rows[0] ?? null;
};

// delete a comment
export const deleteCommentService = async (id: string): Promise<boolean> => {
  const db = getDbPool();
  const result = await db.query(
    `DELETE FROM comments WHERE id = $1 RETURNING id`,
    [id]
  );
  return (result.rows?.length ?? 0) > 0;
};