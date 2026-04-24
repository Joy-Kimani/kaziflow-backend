import { getDbPool } from "../database/configDb.js";

interface teamMembersResponse{
    id:string;
    team_id:string;
    user_id:string;
    role:string;
    joined_at:string;
}

//get all team members from a workspace
export const getAllTeamMembersService = async(): Promise<teamMembersResponse[]| []> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM team_members ORDER BY joined_at DESC`
    );
    return result.rows;
};

//get team members by their team id
export const getTeamMembersByIdService = async(id:string): Promise<teamMembersResponse | null> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM team_members WHERE id = $1`,
        [id]
    );
    return result.rows[0] || null;
};

//get team members by team_id/workspace
export const getTeamMembersByTeamIdService = async(team_id:string): Promise<teamMembersResponse[]> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM team_members WHERE team_id = $1`,
        [team_id]
    )
    return result.rows;
};

//get team members by their user_id
export const getTeamMembersByUserIdService = async(user_id:string): Promise<teamMembersResponse[]> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM team_members WHERE user_id = $1`,
        [user_id]
    )
    return result.rows;
};

//get team member by role owner|admin|member
export const getTeamMembersByRoleService = async(role:string): Promise<teamMembersResponse[]> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM team_members WHERE role = $1`,
        [role]
    )
    return result.rows;
}

//create team members
export const createTeamMembersService = async(team_id:string,user_id:string,role:string): Promise<teamMembersResponse> => {
    const db = getDbPool();
    const result = await db.query(
        `INSERT INTO team_members(team_id,user_id,role) VALUES($1,$2,$3) RETURNING *`,
        [team_id,user_id,role]
    )
    return result.rows[0];
};

//update 