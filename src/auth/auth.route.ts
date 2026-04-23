import { Hono } from "hono";
import * as authController from "./auth.controller.js";

const authRoutes = new Hono();

authRoutes.post("/register", authController.createUser);
authRoutes.post("/login", authController.loginUser);

export default authRoutes;