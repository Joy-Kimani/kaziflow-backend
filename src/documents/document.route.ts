import { Hono } from "hono";
import * as documentControllers from "./document.controller.js";

const documentRoutes = new  Hono();

//create a document
documentRoutes.post("/documents", documentControllers.createDocumentController);
//get all documents for a team
documentRoutes.get("/documents/:team_id", documentControllers.getAllDocumentsController);
//get document by id
documentRoutes.get("/documents/:id", documentControllers.getDocumentByIdController);
//update document
documentRoutes.put("/documents/:id", documentControllers.updateDocumentController);
//delete document
documentRoutes.delete("/documents/:id", documentControllers.deleteDocumentController);

export default documentRoutes;