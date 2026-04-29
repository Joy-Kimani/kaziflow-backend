import { getDbPool } from "../database/configDb.js";

interface Document {
  id: string;
  team_id: string;
  title: string;
  created_by: string;
  is_archived: boolean;
  created_at: Date;
  updated_at: Date;
}

//create a document
export const createDocumentService = async (team_id: string,title:string, created_by: string, is_archived:string): Promise<string> => {
    const db = getDbPool();
    const result =  await db.query (
        `INSERT INTO documents (team_id, title, created_by, is_archived) VALUES ($1, $2, $3, $4) RETURNING id`,
        [team_id, title, created_by, is_archived]
    );
    return result.rows[0].id;
}

//get all documents for a team
export const getDocumentsByTeamIdService = async (team_id: string): Promise<Document[]> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM documents WHERE team_id = $1`,
        [team_id]
    );
    return result.rows;
}

//get a document by id
export const getDocumentByIdService = async (id: string): Promise<Document> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM documents WHERE id = $1`,
        [id]
    );
    return result.rows[0];
}

//update a document
export const updateDocumentService = async (id: string, title: string, is_archived: string): Promise<void> => {
    const db = getDbPool();
    await db.query(
        `UPDATE documents SET title = $1, is_archived = $2, updated_at = NOW() WHERE id = $3`,
        [title, is_archived, id]
    );
}

//delete a document
export const deleteDocumentService = async (id: string): Promise<void> => {
    const db = getDbPool();
    await db.query(
        `DELETE FROM documents WHERE id = $1`,
        [id]
    );
}   
