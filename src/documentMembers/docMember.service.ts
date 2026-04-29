import { getDbPool } from "../database/configDb.js";

interface DocumentMember {
 id: string;
 document_id: string;
 user_id:string;
 role:string; // owner, editor, viewer
}

//create a document and add a collaborator with role
export const createDocumentMemberService = async(document_id: string, user_id: string, role: string): Promise<string> => {
    const db = getDbPool();
    const result = await db.query(
        `INSERT INTO document_members (document_id, user_id, role) VALUES ($1, $2, $3)
         ON CONFLICT (document_id, user_id) 
         DO UPDATE SET role = EXCLUDED.role
         RETURNING id`,
        [document_id, user_id, role]
    );
    return result.rows[0].id;
}

// export const createDocumentMemberService = async (
//   document_id: string,
//   user_id: string,
//   role: DocumentRole
// ): Promise<string> => {
//   const db = getDbPool();

//   const result = await db.query(
//     `INSERT INTO document_members (document_id, user_id, role)
//      VALUES ($1, $2, $3)
//      ON CONFLICT (document_id, user_id) 
//      DO UPDATE SET role = EXCLUDED.role
//      RETURNING id`,
//     [document_id, user_id, role]
//   );

//   return result.rows[0].id;
// };

//update a document member's role
export const updateDocumentMemberRoleService = async (document_id: string, user_id: string, role: string): Promise<void> => {
    const db = getDbPool();
    await db.query(
        `UPDATE document_members SET role = $1 WHERE document_id = $2 AND user_id = $3`,
        [role, document_id, user_id]
    );
}

//delete a document member
export const deleteDocumentMemberService = async (document_id: string, user_id: string): Promise<void> => {
    const db = getDbPool();
    await db.query(
        `DELETE FROM document_members WHERE document_id = $1 AND user_id = $2`,
        [document_id, user_id]
    );
}