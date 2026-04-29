import { getDbPool } from "../database/configDb.js";

interface TeamMember {
  id: string;
  team_id: string;
  user_id: string;
  role: "owner" | "admin" | "member";
  joined_at: string;
}

// Get all members of a team
export const getTeamMembers = async (team_id: string): Promise<TeamMember[]> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT * FROM team_members WHERE team_id = $1 ORDER BY joined_at DESC`,
    [team_id]
  );
  return result.rows;
};

// Get a specific member in a team 
export const getTeamMember = async (team_id: string,user_id: string): Promise<TeamMember | null> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT * FROM team_members WHERE team_id = $1 AND user_id = $2`,
    [team_id, user_id]
  );
  return result.rows[0] || null;
};

// // Add member (invite or direct)
// export const addTeamMember = async (team_id: string,user_id: string,role: "owner" | "admin" | "member" = "member"): Promise<TeamMember> => {
//   const db = getDbPool();
//   const result = await db.query(
//     `INSERT INTO team_members (team_id, user_id, role)
//      VALUES ($1, $2, $3)
//      RETURNING *`,
//     [team_id, user_id, role]
//   );
//   return result.rows[0];
// };

// Add member (invite or direct)
export const addTeamMember = async (team_id: string,user_id: string,role: "owner" | "admin" | "member" = "member"): Promise<TeamMember> => {
  const db = getDbPool();
  const result = await db.query(
    `INSERT INTO team_members (team_id, user_id, role)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [team_id, user_id, role]
  );
  return result.rows[0];
};

// Update role
export const updateTeamMemberRole = async (team_id: string,user_id: string,role: "owner" | "admin" | "member"): Promise<TeamMember | null> => {
  const db = getDbPool();
  const result = await db.query(
    `UPDATE team_members 
     SET role = $1 
     WHERE team_id = $2 AND user_id = $3
     RETURNING *`,
    [role, team_id, user_id]
  );
  return result.rows[0] || null;
};

// Remove member
export const removeTeamMember = async (team_id: string,user_id: string): Promise<void> => {
  const db = getDbPool();
  await db.query(
    `DELETE FROM team_members WHERE team_id = $1 AND user_id = $2`,
    [team_id, user_id]
  );
};
