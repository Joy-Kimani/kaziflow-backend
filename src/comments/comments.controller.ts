import type { Context } from 'hono';
import * as commentsService from './comments.service.js';

// create a comment
export const createCommentController = async (c: Context) => {
  try {
    const user = c.user;
    if (!user) return c.json({ error: "Unauthorized" }, 401);

    const body = await c.req.json();
    const { document_id, parent_id, content, anchor } = body;

    if (!document_id || !content) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const commentId = await commentsService.createCommentService({
      document_id,
      user_id: user.user_id,
      parent_id: parent_id ?? null,
      content,
      anchor: anchor ?? null,
    });

    return c.json({ id: commentId }, 201);
  } catch (error) {
    return c.json({ error: "Failed to create comment" }, 500);
  }
};

// get all comments for a document
export const getCommentsByDocumentController = async (c: Context) => {
  try {
    const document_id = c.req.param("document_id");
    if (!document_id) return c.json({ error: "Document ID is required" }, 400);

    const comments = await commentsService.getCommentsByDocumentService(document_id);
    return c.json(comments);
  } catch (error) {
    return c.json({ error: "Failed to get comments" }, 500);
  }
};

// get replies for a comment
export const getCommentRepliesController = async (c: Context) => {
  try {
    const parent_id = c.req.param("parent_id");
    if (!parent_id) return c.json({ error: "Parent comment ID is required" }, 400);

    const replies = await commentsService.getCommentRepliesService(parent_id);
    return c.json(replies);
  } catch (error) {
    return c.json({ error: "Failed to get replies" }, 500);
  }
};

// get all comments by the authenticated user
export const getCommentsByUserController = async (c: Context) => {
  try {
    const user = c.user;
    if (!user) return c.json({ error: "Unauthorized" }, 401);

    const comments = await commentsService.getCommentsByUserService(user.user_id);
    return c.json(comments);
  } catch (error) {
    return c.json({ error: "Failed to get user comments" }, 500);
  }
};

// update a comment
export const updateCommentController = async (c: Context) => {
  try {
    const id = c.req.param("id");
    if (!id) return c.json({ error: "Comment ID is required" }, 400);

    const body = await c.req.json();
    const { content, anchor } = body;

    if (!content && !anchor) {
      return c.json({ error: "No fields provided to update" }, 400);
    }

    const updated = await commentsService.updateCommentService(id, {
      ...(content && { content }),
      ...(anchor && { anchor }),
    });

    if (!updated) return c.json({ error: "Comment not found" }, 404);

    return c.json({ message: "Comment updated successfully" });
  } catch (error) {
    return c.json({ error: "Failed to update comment" }, 500);
  }
};

// resolve or unresolve a comment
export const resolveCommentController = async (c: Context) => {
  try {
    const user = c.user;
    if (!user) return c.json({ error: "Unauthorized" }, 401);

    const id = c.req.param("id");
    if (!id) return c.json({ error: "Comment ID is required" }, 400);

    const body = await c.req.json();
    const { resolved } = body;

    if (resolved === undefined) {
      return c.json({ error: "Missing required field: resolved" }, 400);
    }

    const updated = await commentsService.resolveCommentService(id, resolved);
    if (!updated) return c.json({ error: "Comment not found" }, 404);

    return c.json({ message: `Comment ${resolved ? "resolved" : "unresolved"} successfully` });
  } catch (error) {
    return c.json({ error: "Failed to resolve comment" }, 500);
  }
};

// delete a comment
export const deleteCommentController = async (c: Context) => {
  try {
    const id = c.req.param("id");
    if (!id) return c.json({ error: "Comment ID is required" }, 400);

    const deleted = await commentsService.deleteCommentService(id);
    if (!deleted) return c.json({ error: "Comment not found" }, 404);

    return c.json({ message: "Comment deleted successfully" });
  } catch (error) {
    return c.json({ error: "Failed to delete comment" }, 500);
  }
};