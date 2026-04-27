import { Hono } from "hono";
import * as teamMembersControllers from "./teamMembers.controller.js";
// import { protectedRoute } from "../middleware/auth.middleware.js";

const teamMembersRoutes = new Hono();

// GET /api/teams/:team_id/members
teamMembersRoutes.get("/:team_id", teamMembersControllers.getTeamMembers);

// GET /api/teams/:team_id/members/:user_id
teamMembersRoutes.get("/:team_id/:user_id", teamMembersControllers.getTeamMember);

// POST /api/teams/:team_id/members
teamMembersRoutes.post("/", teamMembersControllers.addTeamMember);

// PATCH /api/teams/:team_id/members/:user_id
teamMembersRoutes.patch("/:team_id/:user_id", teamMembersControllers.updateTeamMemberRole);

// DELETE /api/teams/:team_id/members/:user_id
teamMembersRoutes.delete("/:team_id/:user_id", teamMembersControllers.removeTeamMember);

export default teamMembersRoutes;