// Load environment variables
import "dotenv/config";
import { type Next, type Context } from "hono";
import jwt from "jsonwebtoken";

/**
 * JWT Payload (aligned with your DB)
 */
interface DecodedToken {
  user_id: string;       // UUID (NOT number)
  email: string;
  first_name?: string;
  last_name?: string;
  iat: number;
  exp: number;
}

/**
 * App-level roles (not DB roles directly)
 * NOTE:
 * - 'admin' here = system-level (future use)
 * - team roles handled separately (team_members table)
 */
type UserRole = "authenticated" | "public";

/**
 * Extend Hono Context
 */
declare module "hono" {
  interface Context {
    user?: DecodedToken;
  }
}

/**
 * Verify JWT
 */
export const verifyToken = async (
  token: string,
  secret: string
): Promise<DecodedToken | null> => {
  try {
    const decoded = jwt.verify(token, secret) as DecodedToken;
    return decoded;
  } catch (error: any) {
    console.error("Token verification failed:", error.message);
    return null;
  }
};

/**
 * Core Auth Middleware (Kaziflow-style)
 */
export const authMiddleware = async (
  c: Context,
  next: Next,
  requiredRole: UserRole = "authenticated"
) => {
  const authHeader = c.req.header("Authorization");

  // Public routes don't require auth
  if (requiredRole === "public") {
    return next();
  }

  if (!authHeader) {
    return c.json({ error: "Authorization header is required" }, 401);
  }

  if (!authHeader.startsWith("Bearer ")) {
    return c.json({ error: "Bearer token is required" }, 401);
  }

  const token = authHeader.substring(7);

  const decoded = await verifyToken(
    token,
    process.env.JWT_SECRET as string
  );

  if (!decoded) {
    return c.json({ error: "Invalid or expired token" }, 401);
  }

  // Attach user to context
  c.user = decoded;

  return next();
};

/**
 * Prebuilt middleware shortcuts
 */

// Public route (no auth required)
export const publicRoute = async (c: Context, next: Next) =>
  authMiddleware(c, next, "public");

// Any logged-in user
export const protectedRoute = async (c: Context, next: Next) =>
  authMiddleware(c, next, "authenticated");