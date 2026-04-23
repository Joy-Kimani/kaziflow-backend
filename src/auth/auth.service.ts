import { getDbPool } from "../database/configDb.js";

// Create user
// export const createUserService = async (email: string,password_hash: string,avatar_url: string, first_name:string, last_name:string): Promise<string> => {
//   const db = getDbPool();
//   const result = await db.query(
//     `INSERT INTO users (email, password_hash, avatar_url, first_name, last_name) VALUES ($1, $2, $3, $4)`,
//     [email, password_hash, avatar_url, first_name, last_name]
//   );

//   return result.rowCount === 1 ? "User registered successfully" : "Failed to register user";

// };

export const createUserService = async (email: string,password_hash: string,avatar_url: string,first_name: string,last_name: string
) => {
  try {
     const db = getDbPool();
    const result = await db.query(
      `INSERT INTO users (email, password_hash, avatar_url, first_name, last_name)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [email, password_hash, avatar_url, first_name, last_name]
    );

    return {
      success: true,
      message: "User created",
      user: result.rows[0],
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};

// Login user
export const loginUserService = async (email: string) => {
  try {
    const db = getDbPool();
    const result = await db.query(
      `SELECT * FROM users WHERE email = $1`,
      [email]
    );

    if (result.rows.length === 0) {
      return {
        success: false,
        message: "User not found",
      };
    }

    return {
      success: true,
      user: result.rows[0],
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};