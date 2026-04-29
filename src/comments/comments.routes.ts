import { Hono } from "hono";
import * as commentControllers from "./comments.controller.js";

 const commentRoutes = new Hono(); 

//create comment
commentRoutes.post("/comments", commentControllers.createCommentController);
//get all comments
commentRoutes.get("/comments/:document_id", commentControllers.getCommentsByDocumentController);
//get replies for a comment
commentRoutes.get("/comments/:parent_id", commentControllers.getCommentRepliesController);
//get all comments by the authenticated user
commentRoutes.get("/user/comments", commentControllers.getCommentsByUserController);
//update a comment
commentRoutes.put("/comments/:id", commentControllers.updateCommentController);
//resolve a comment
commentRoutes.put("/comments/:id/resolve", commentControllers.resolveCommentController);
//delete a comment
commentRoutes.delete("/comments/:id", commentControllers.deleteCommentController);

export default commentRoutes;
