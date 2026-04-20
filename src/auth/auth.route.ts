import { getDbPool } from "../database/configDb.js";

//create user 
export const createUserService =  async (email:string, password_hash:string, full_name:string, avatar_url:string): Promise<string> => {
    const db = getDbPool();
    const result = await db.request()
         .input('email', email)
         .input('password_hash', password_hash)
         .input('full_name', full_name)
         .input('avatar_url', avatar_url)
    return result.rowsAffected[0] === 1 ? "User Registered successfully" : "Failed to register user";
}