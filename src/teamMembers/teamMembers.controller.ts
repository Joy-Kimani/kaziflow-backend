import type { Context } from "hono";
import * as teamMemberService from "./teamMembers.service.js";

// UUID validator
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isValidUUID = (id: string) => UUID_REGEX.test(id);

// Get all members of a team
export const getTeamMembers = async (c: Context) => {
  try {
    const team_id = c.req.param("team_id");

    if (!team_id || !isValidUUID(team_id)) {
      return c.json({ error: "Invalid team_id" }, 400);
    }

    const members = await teamMemberService.getTeamMembers(team_id);

    return c.json(members);
  } catch (error) {
    console.error("Error fetching team members:", error);
    return c.json({ error: "Failed to fetch team members" }, 500);
  }
};

// Get specific member in a team
export const getTeamMember = async (c: Context) => {
  try {
    const team_id = c.req.param("team_id");
    const user_id = c.req.param("user_id");

    if (!isValidUUID(team_id) || !isValidUUID(user_id)) {
      return c.json({ error: "Invalid IDs" }, 400);
    }

    const member = await teamMemberService.getTeamMember(team_id, user_id);

    if (!member) {
      return c.json({ error: "Member not found" }, 404);
    }

    return c.json(member);
  } catch (error) {
    console.error("Error fetching member:", error);
    return c.json({ error: "Failed to fetch member" }, 500);
  }
};

// Add member to team
export const addTeamMember = async (c: Context) => {
  try {
    const body = await c.req.json();
    const { team_id, user_id, role } = body;

    if (!isValidUUID(team_id) || !isValidUUID(user_id)) {
      return c.json({ error: "Invalid IDs" }, 400);
    }

    const member = await teamMemberService.addTeamMember(
      team_id,
      user_id,
      role || "member"
    );

    return c.json(member, 201);
  } catch (error: any) {
    console.error("Error adding member:", error);

    // Handle duplicate (UNIQUE constraint)
    if (error.code === "23505") {
      return c.json({ error: "User already in team" }, 400);
    }

    return c.json({ error: "Failed to add member" }, 500);
  }
};

// Update member role
export const updateTeamMemberRole = async (c: Context) => {
  try {
    const team_id = c.req.param("team_id");
    const user_id = c.req.param("user_id");

    if (!isValidUUID(team_id) || !isValidUUID(user_id)) {
      return c.json({ error: "Invalid IDs" }, 400);
    }

    const body = await c.req.json();
    const { role } = body;

    if (!role) {
      return c.json({ error: "Role is required" }, 400);
    }

    const updated = await teamMemberService.updateTeamMemberRole(
      team_id,
      user_id,
      role
    );

    if (!updated) {
      return c.json({ error: "Member not found" }, 404);
    }

    return c.json(updated);
  } catch (error) {
    console.error("Error updating role:", error);
    return c.json({ error: "Failed to update role" }, 500);
  }
};

// Remove member from team
export const removeTeamMember = async (c: Context) => {
  try {
    const team_id = c.req.param("team_id");
    const user_id = c.req.param("user_id");

    if (!isValidUUID(team_id) || !isValidUUID(user_id)) {
      return c.json({ error: "Invalid IDs" }, 400);
    }

    await teamMemberService.removeTeamMember(team_id, user_id);

    return c.json({ message: "Member removed successfully" });
  } catch (error) {
    console.error("Error removing member:", error);
    return c.json({ error: "Failed to remove member" }, 500);
  }
};