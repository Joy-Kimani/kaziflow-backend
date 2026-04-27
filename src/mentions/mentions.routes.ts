import * as mentionsController from "./mentions.controller.js"; 
import { type Context, Hono } from "hono";

const mentionRoutes = new Hono();

// Get mentions for current user (docs)
mentionRoutes.get("/mentions/me/docs", mentionsController.getMentionByDocs);

// Get mentions for current user (comments)
mentionRoutes.get("/mentions/me/comments", mentionsController.getMentionByComs);

export default mentionRoutes;