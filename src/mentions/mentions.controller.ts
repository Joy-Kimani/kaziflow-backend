import type { Context } from "hono";
import * as mentionServices from "./mentions.service.js";

// UUID validator
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Extract user_id (from auth)
const parseUserId = (c: Context): string | null => {
  const user = c.get("user"); 
  if (user?.id && UUID_REGEX.test(user.id)) return user.id;

  // fallback 
  const id = c.req.param("id");
  if (id && UUID_REGEX.test(id)) return id;

  return null;
};

// GET /mentions/me (docs)
export const getMentionByDocs = async (c: Context) => {
  try {
    const user_id = parseUserId(c);
    if (!user_id) return c.json({ error: "Invalid user ID" }, 400);

    const mentions = await mentionServices.getMentionsDocsService(user_id);

    return c.json({
      count: mentions.length,
      data: mentions,
    });
  } catch (error) {
    console.error("Error fetching mentions (docs):", error);
    return c.json({ error: "Failed to fetch mentions" }, 500);
  }
};

// GET /mentions/me (comments)
export const getMentionByComs = async (c: Context) => {
  try {
    const user_id = parseUserId(c);
    if (!user_id) return c.json({ error: "Invalid user ID" }, 400);

    const mentions = await mentionServices.getMentionsCommentService(user_id);

    return c.json({
      count: mentions.length,
      data: mentions,
    });
  } catch (error) {
    console.error("Error fetching mentions (comments):", error);
    return c.json({ error: "Failed to fetch mentions" }, 500);
  }
};