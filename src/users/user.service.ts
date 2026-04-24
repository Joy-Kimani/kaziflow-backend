import { getDbPool } from "../database/configDb.js";

interface UserResponse {
  first_name: string;
  last_name: string;
  email: string;
  password_hash: string;
  avatar_url?: string;
  id: string;
}

//get all users
export const getAllUsersService = async (): Promise<UserResponse[]> => {
  const db = getDbPool();
  const result = await db.query(
    `SELECT * FROM users ORDER BY created_at DESC`
  );
  return result.rows;
};

//get user by user_id
export const getUserByIdService = async(id:string) : Promise<UserResponse | null> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM users WHERE id = $1`,
        [id]
    )
    return result.rows[0] || null;
}

//get user by email
export const getUserByEmailService = async (email:string): Promise<UserResponse | null> => {
    const db = getDbPool();
    const result = await db.query(
        `SELECT * FROM users where email = $1`, 
        [email]
    )
    return result.rows[0] || null;
}

//update user by user_id
export const updateUserService = async (id:string, first_name:string,last_name:string,email:string, password_hash:string,avatar_url:string): Promise<string> => {
    const db = getDbPool();
    const  result = await db.query(
        `UPDATE users
         SET first_name = $1, last_name = $2, email = $3, password_hash = $4, avatar_url = $5
         WHERE id = $6
         RETURNING *`,
         [first_name,last_name, email, password_hash, avatar_url, id]
    );
    return result.rowCount === 1 ? "User updated successfully" : "Failed to update user, try again";
};

// Delete user by user_id
export const deleteUserService = async (id: string): Promise<string> => {
  const db = getDbPool();
  const result = await db.query(
    `DELETE FROM users WHERE id = $1`,
    [id]
  );
  return result.rowCount === 1 ? "User deleted successfully " : "Failed to delete user";
};