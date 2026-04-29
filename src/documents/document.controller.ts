import type { Context } from 'hono';
import * as documentsService from './document.service.js';

//create a document
export const createDocumentController = async (c: Context) => {
  try {
    const user = c.user;
    if (!user) return c.json({ error: "Unauthorized" }, 401);

    const body = await c.req.json();
    const { team_id, title, is_archived } = body;

    if (!team_id || !title || is_archived === undefined) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const documentId = await documentsService.createDocumentService(team_id,title,user.user_id, is_archived);

    return c.json({ id: documentId }, 201);
  } catch (error) {
    return c.json({ error: "Failed to create document" }, 500);
  }
};

//get all documents for a team
export const getAllDocumentsController = async(c:Context) => {
    try{
        const team_id = c.req.param("team_id");

        if(!team_id) return c.json({error:"Team ID is required"}, 400);
        const documents = await documentsService.getDocumentsByTeamIdService(team_id);
        return c.json(documents);
    } catch (error) {
        return c.json({ error: "Failed to get documents" }, 500);
    }
};

//get a document by id
export const getDocumentByIdController = async(c:Context) => {
    try{
        const id = c.req.param("id");
        if(!id) return c.json({error: "Document ID is required"}, 400);
        const documents = await documentsService.getDocumentByIdService(id);
        return c.json(documents);
    } catch(error) {
        return c.json({error: "Failed to get documents"}, 500)
    }
}

//update document
export const updateDocumentController = async(c:Context) => {
    try{
        const id = c.req.param("id");
        if(!id) return c.json({error: "Document ID is required"}, 400);

        const body = await c.req.json();
        const { title, is_archived } = body;

        if (!title || is_archived === undefined) {
            return c.json({ error: "Missing required fields" }, 400);
        }

        await documentsService.updateDocumentService(id, title, is_archived);
        return c.json({ message: "Document updated successfully" });
    } catch (error) {
        return c.json({ error: "Failed to update document" }, 500);
    }
}

//delete document
export const deleteDocumentController = async(c:Context) => {
    try{
        const id = c.req.param("id");
        if(!id) return c.json({error: "Document ID is required"}, 400);

        await documentsService.deleteDocumentService(id);
        return c.json({ message: "Document deleted successfully" });
    } catch (error) {
        return c.json({ error: "Failed to delete document" }, 500);
    }
}   