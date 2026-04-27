import type { Context } from "hono";
import * as teamServices from "./team.service.js";

// UUID validator
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const parseTeamId = (c: Context): string | null => {
  const id = c.req.param("id");
  if (!id || !UUID_REGEX.test(id)) return null;
  return id;
};


//  Get all teams for CURRENT USER
export const getUserTeams = async (c: Context) => {
  try {
    const user = c.user;
    if (!user) return c.json({ error: "Unauthorized" }, 401);

    const teams = await teamServices.getUserTeams(user.user_id);

    return c.json(teams);
  } catch (error: any) {
    console.error("Error fetching user teams:", error.message);
    return c.json({ error: "Failed to fetch teams" }, 500);
  }
};

// Get single team
export const getTeamById = async (c: Context) => {
  try {
    const id = parseTeamId(c);
    if (!id) return c.json({ error: "Invalid team ID" }, 400);

    const team = await teamServices.getTeamById(id);
    if (!team) return c.json({ error: "Team not found" }, 404);

    return c.json(team);
  } catch (error) {
    console.error("Error fetching team:", error);
    return c.json({ error: "Failed to fetch team" }, 500);
  }
};

// Create team (owner = logged-in user)
export const createTeam = async (c: Context) => {
  try {
    const user = c.user;
    if (!user) return c.json({ error: "Unauthorized" }, 401);

    const body = await c.req.json();
    const { name } = body;

    if (!name) {
      return c.json({ error: "Team name is required" }, 400);
    }

    const team = await teamServices.createTeam(
      name,
      user.user_id //owner comes from token, NOT request body
    );

    return c.json(team, 201);
  } catch (error) {
    console.error("Error creating team:", error);
    return c.json({ error: "Failed to create team" }, 500);
  }
};

//  Update team name
export const updateTeam = async (c: Context) => {
  try {
    const id = parseTeamId(c);
    if (!id) return c.json({ error: "Invalid team ID" }, 400);

    const body = await c.req.json();
    const { name } = body;

    if (!name) {
      return c.json({ error: "Team name is required" }, 400);
    }

    const updated = await teamServices.updateTeam(id, name);

    if (!updated) {
      return c.json({ error: "Team not found" }, 404);
    }

    return c.json(updated);
  } catch (error) {
    console.error("Error updating team:", error);
    return c.json({ error: "Failed to update team" }, 500);
  }
};

/**
 * Delete team
 * Should be protected by owner check in middleware
 */
export const deleteTeam = async (c: Context) => {
  try {
    const id = parseTeamId(c);
    if (!id) return c.json({ error: "Invalid team ID" }, 400);

    const deleted = await teamServices.deleteTeam(id);

    if (!deleted) {
      return c.json({ error: "Team not found" }, 404);
    }

    return c.json({ message: "Team deleted successfully" });
  } catch (error) {
    console.error("Error deleting team:", error);
    return c.json({ error: "Failed to delete team" }, 500);
  }
};