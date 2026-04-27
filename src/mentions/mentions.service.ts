import { getDbPool } from "../database/configDb.js";

interface Mention {
  id: string;
  user_id: string;
  document_id: string;
  comment_id: string;
  created_at: Date;
}

// Get all mentions for a user across documents
export const getMentionsDocsService = async (user_id: string): Promise<Mention[]> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT id, user_id, document_id, comment_id, created_at FROM mentions
    WHERE user_id = $1 AND document_id IS NOT NULL
    ORDER BY created_at DESC `,
    [user_id]
  );

  return result.rows;
};

// Get all mentions for a user in comments
export const getMentionsCommentService = async (user_id: string): Promise<Mention[]> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT id, user_id, document_id, comment_id, created_at
    FROM mentions WHERE user_id = $1 AND comment_id IS NOT NULL
    ORDER BY created_at DESC `,
    [user_id]
  );

  return result.rows;
};