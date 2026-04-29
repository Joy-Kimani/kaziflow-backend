import type { Context } from "hono";
import * as docMemberService from "./docMember.service.js";

//create a document member
export const createDocumentMemberController = async (c: Context) => {
    try{
    const { document_id, user_id, role } = await c.req.json();
    const id = await docMemberService.createDocumentMemberService(document_id, user_id, role);
    return c.json({ id });
    } catch (error) {
        console.error("Error creating document member:", error);
        return c.json({ error: "Failed to create document member" }, 500);
    }
}

//update a document member's role
export const updateDocumentMemberRoleController = async (c: Context) => {
    try {
        const { document_id, user_id, role } = await c.req.json();
        await docMemberService.updateDocumentMemberRoleService(document_id, user_id, role);
        return c.json({ message: "Document member role updated successfully" });
    } catch (error) {
        console.error("Error updating document member role:", error);
        return c.json({ error: "Failed to update document member role" }, 500);
    }
}

//delete a document member
export const deleteDocumentMemberController = async (c: Context) => {
    try {
        const { document_id, user_id } = await c.req.json();
        await docMemberService.deleteDocumentMemberService(document_id, user_id);
        return c.json({ message: "Document member deleted successfully" });
    } catch (error) {
        console.error("Error deleting document member:", error);
        return c.json({ error: "Failed to delete document member" }, 500);
    }
}