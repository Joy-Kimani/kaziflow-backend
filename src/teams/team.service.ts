import { getDbPool } from "../database/configDb.js";

interface Team {
  id: string;
  name: string;
  owner_id: string;
  created_at: Date;
}

// Get all teams for a user (teams where user is a member)
export const getUserTeams = async (user_id: string): Promise<Team[]> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT t.* FROM teams t 
     JOIN team_members tm ON tm.team_id = t.id 
     WHERE tm.user_id = $1 
     ORDER BY t.created_at DESC`,
    [user_id]
  );
  return result.rows;
};

// Get single team
export const getTeamById = async (id: string): Promise<Team | null> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT * FROM teams WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
};

// Create team and add owner as member
export const createTeam = async (name: string,owner_id: string): Promise<Team> => {
  const db = getDbPool();
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const teamResult = await client.query(
      `INSERT INTO teams (name, owner_id) VALUES ($1, $2) RETURNING *`,
      [name, owner_id]
    );
    const team = teamResult.rows[0];
    // add owner to team_members
    await client.query(
      `INSERT INTO team_members (team_id, user_id, role) VALUES ($1, $2, 'owner')`,
      [team.id, owner_id]
    );
    await client.query("COMMIT");
    return team;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

// Update team name
export const updateTeam = async (id: string,name: string): Promise<Team | null> => {
  const db = getDbPool();
  const result = await db.query(
    `UPDATE teams SET name = $1 WHERE id = $2 RETURNING *`,
    [name, id]
  );
  return result.rows[0] || null;
};

// Delete team (should be protected at controller level)
export const deleteTeam = async (id: string): Promise<boolean> => {
  const db = getDbPool();
  const result = await db.query(
    `DELETE FROM teams WHERE id = $1`,
    [id]
  );
  return result.rowCount === 1;
};