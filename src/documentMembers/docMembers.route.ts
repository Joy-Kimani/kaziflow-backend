// C
// POST /documents/:id/members — add collaborator with role
// U
// PATCH /documents/:id/members/:userId — change role
// D
// DELETE /documents/:id — hard delete (cascade to all children)
import { Hono } from "hono";
import * as docMemberController from "./docMember.controller.js";

const documentMemberRoutes = new Hono();

//add a collaborator
documentMemberRoutes.post("/documents/:id/members", docMemberController.createDocumentMemberController);
//update role
documentMemberRoutes.put("/documents/:id/members/:user_id", docMemberController.updateDocumentMemberRoleController);
//delete
documentMemberRoutes.delete("/documents/:id", docMemberController.deleteDocumentMemberController);

export default documentMemberRoutes