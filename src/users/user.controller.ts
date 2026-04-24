import type { Context } from "hono"
import * as userServices from "./user.service.js"

// UUID validator
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const parseUserId = (c: Context): string | null => {
  const id = c.req.param('id');
  if (!id || !UUID_REGEX.test(id)) return null;
  return id;
};

// Get all users for admin dashboard
export const getAllUsers = async (c: Context) => {
  try {
    const result = await userServices.getAllUsersService();
    if (result.length === 0) {
      return c.json({ message: "No users found" }, 404);
    }
    const resultWithoutPassword = result.map(({ password_hash, ...user }) => user);
    return c.json(resultWithoutPassword);
  } catch (error: any) {
    console.error('Error fetching users:', error.message);
    return c.json({ error: 'Failed to fetch users' }, 500);
  }
};

// Get user by id
export const getUserById = async (c: Context) => {
  try {
    const id = parseUserId(c);
    if (!id) return c.json({ error: 'A valid UUID is required' }, 400);

    const result = await userServices.getUserByIdService(id);
    if (!result) return c.json({ error: 'User not found' }, 404);

    const { password_hash, ...userWithoutPassword } = result;
    return c.json(userWithoutPassword);
  } catch (error) {
    console.error('Error fetching user:', error);
    return c.json({ error: 'Failed to fetch user' }, 500);
  }
};

// Update user by id
export const updateUser = async (c: Context) => {
  try {
    const id = parseUserId(c);
    if (!id) return c.json({ error: 'A valid UUID is required' }, 400);

    const body = await c.req.json();
    const { first_name, last_name, email, password_hash, avatar_url } = body;

    if (!first_name || !last_name || !email || !password_hash || !avatar_url) {
      return c.json({ error: 'All fields are required: first_name, last_name, email, password_hash, avatar_url' }, 400);
    }

    const checkExists = await userServices.getUserByIdService(id);
    if (!checkExists) return c.json({ error: 'User not found' }, 404);

    const result = await userServices.updateUserService(id, first_name, last_name, email, password_hash, avatar_url);
    return c.json({ message: result }, 200);
  } catch (error) {
    console.error('Error updating user:', error);
    return c.json({ error: 'Failed to update user' }, 500);
  }
};

// Delete user by id
export const deleteUser = async (c: Context) => {
  try {
    const id = parseUserId(c);
    if (!id) return c.json({ error: 'A valid UUID is required' }, 400);

    const check = await userServices.getUserByIdService(id);
    if (!check) return c.json({ error: 'User not found' }, 404);

    const result = await userServices.deleteUserService(id);
    if (result === "Failed to delete user") {
      return c.json({ error: result }, 500);
    }

    return c.json({ message: result }, 200);
  } catch (error) {
    console.error('Error deleting user:', error);
    return c.json({ error: 'Failed to delete user' }, 500);
  }
};