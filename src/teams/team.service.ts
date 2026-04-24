import { getDbPool } from "../database/configDb.js";

interface TeamResponse {
  id: string;
  name: string;
  owner_id: string;
  created_at: Date;
}

//get all teams 
export const getAllTeamsService = async(): Promise<TeamResponse[]> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM teams ORDER BY created_at DESC`
    );
    return result.rows;
};

//get team by team_id
export const getTeamByIdService = async(id:string): Promise<TeamResponse | null> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM teams WHERE id = $1`,
        [id]
    );
    return result.rows[0] || null;
};

//get teams by owner_id
export const getTeamsByOwnerIdService = async(owner_id:string): Promise<TeamResponse[]> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM teams WHERE owner_id = $1 ORDER BY created_at DESC`,
        [owner_id]
    );
    return result.rows;
};

//create team
export const createTeamService = async(name:string, owner_id:string): Promise<TeamResponse> => {
    const db = getDbPool();
    const result = await db.query(
        `INSERT INTO teams (name, owner_id) VALUES ($1, $2) RETURNING *`,
        [name, owner_id]
    );
    return result.rows[0];
};

//delete team by team_id
export const deleteTeamService = async(id:string): Promise<string> => {
    const db = getDbPool();
    const result = await db.query(
        `DELETE FROM teams WHERE id = $1`,
        [id]
    );
    return result.rowCount === 1 ? "Team deleted successfully" : "Failed to delete team, try again";
};