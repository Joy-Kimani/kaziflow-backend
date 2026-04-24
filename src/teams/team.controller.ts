import type { Context } from "hono";
import * as teamServices from "./team.service.js";

// UUID validator
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const parseTeamId = (c: Context): string | null => {
  const id = c.req.param('id');
  if (!id || !UUID_REGEX.test(id)) return null;
  return id;
};

// Get all teams
export const getAllTeams = async (c: Context) => {
  try {
    const result = await teamServices.getAllTeamsService();
    if (result.length === 0) {
      return c.json({ message: "No teams found" }, 404);
    }
    return c.json(result);
  } catch (error: any) {
    console.error('Error fetching teams:', error.message);
    return c.json({ error: 'Failed to fetch teams' }, 500);
  }
};

// Get team by id
export const getTeamById = async (c: Context) => {
  try {
    const id = parseTeamId(c);
    if (!id) return c.json({ error: 'A valid UUID is required' }, 400);

    const result = await teamServices.getTeamByIdService(id);
    if (!result) return c.json({ error: 'Team not found' }, 404);

    return c.json(result);
  } catch (error) {
    console.error('Error fetching team:', error);
    return c.json({ error: 'Failed to fetch team' }, 500);
  }
};

// Get teams by owner_id
export const getTeamsByOwnerId = async (c: Context) => {
  try {
    const owner_id = c.req.param('owner_id');
    if (!owner_id || !UUID_REGEX.test(owner_id)) {
      return c.json({ error: 'A valid owner_id UUID is required' }, 400);
    }

    const result = await teamServices.getTeamsByOwnerIdService(owner_id);
    if (result.length === 0) {
      return c.json({ message: 'No teams found for this owner' }, 404);
    }

    return c.json(result);
  } catch (error) {
    console.error('Error fetching teams by owner_id:', error);
    return c.json({ error: 'Failed to fetch teams' }, 500);
  }
};

// Create team
export const createTeam = async (c: Context) => {
  try {
    const body = await c.req.json();
    const { name, owner_id } = body;

    if (!name || !owner_id) {
      return c.json({ error: 'Both name and owner_id are required' }, 400);
    }

    if (!UUID_REGEX.test(owner_id)) {
      return c.json({ error: 'owner_id must be a valid UUID' }, 400);
    }

    const result = await teamServices.createTeamService(name, owner_id);
    return c.json(result, 201);
  } catch (error) {
    console.error('Error creating team:', error);
    return c.json({ error: 'Failed to create team' }, 500);
  }
};

// Delete team by id
export const deleteTeam = async (c: Context) => {
  try {
    const id = parseTeamId(c);
    if (!id) return c.json({ error: 'A valid UUID is required' }, 400);

    const result = await teamServices.deleteTeamService(id);
    return c.json({ message: result }, 200);
  } catch (error) {
    console.error('Error deleting team:', error);
    return c.json({ error: 'Failed to delete team' }, 500);
  }
};      
