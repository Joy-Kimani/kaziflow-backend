import bcrypt from "bcrypt";
import type { Context } from "hono";
import * as authService from "./auth.service.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { sendNotificationEmail } from "../mailer/mailer.js";

dotenv.config();

//Request Types
interface CreateUserRequest {
  first_name: string;
  last_name: string;
  email: string;
  password_hash: string;
  avatar_url?: string;
}

interface LoginRequest {
  email: string;
  password_hash: string;
}

// JWT Payload (UUID-based)
interface UserPayload {
  user_id: string; // UUID
  first_name: string;
  last_name: string;
  email: string;
}

// REGISTER USER
export const createUser = async (c: Context) => {
  try {
    const body = (await c.req.json()) as CreateUserRequest;

    // basic validation
    if (!body.email || !body.password_hash || !body.first_name) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // hash password
    const password_hash = await bcrypt.hash(body.password_hash, 10);

    // default avatar 
    const avatar = body.avatar_url ||
      `https://api.dicebear.com/7.x/avataaars/svg?seed=${body.first_name}`;

    // create user in DB
    const result = await authService.createUserService(body.email,password_hash,avatar,body.first_name,body.last_name);

    if (!result.success) {
      console.error("DB error:", result.message);
      return c.json({ error: result.message }, 400);
    }

    // send notification email
    const emailResult = await sendNotificationEmail(
      body.email, 
      body.first_name, 
      "User Registration Successful", 
      "Welcome to KaziFlow! Your account has been created successfully Please proceed to login.");
    console.log("Email result:", emailResult);

    return c.json(
      { message: "User registered successfully", user: result.user,},
      201
    );
  } catch (error: any) {
    console.error("Register error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
};

// LOGIN USER
export const loginUser = async (c: Context) => {
  try {
    const body = (await c.req.json()) as LoginRequest;

    // get user from DB
    const result = await authService.loginUserService(body.email);

    if (!result.success || !result.user) {
      return c.json({ error: "Invalid email or password" }, 401);
    }

    const user = result.user;

    // compare password hash
    const isValid = await bcrypt.compare(body.password_hash, user.password_hash);

    if (!isValid) {
      return c.json({ error: "Invalid email or password" }, 401);
    }

    // create payload
    const payload: UserPayload = {
      user_id: user.id, // UUID
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    };

    // sign token
    const token =
      "Bearer " +
      jwt.sign(payload, process.env.JWT_SECRET as string, {
        expiresIn: "1h",
      });

    return c.json(
      {
        message: "Login successful",
        token,
        user,
      },
      200
    );
  } catch (error: any) {
    console.error("Login error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
};