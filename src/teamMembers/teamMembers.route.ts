import { Hono } from "hono";
import * as teamMembersControllers from "./teamMembers.controller.js";
// import { protectedRoute } from "../middleware/auth.middleware.js";

const teamMembersRoutes = new Hono();

// get all members of a team
teamMembersRoutes.get("/teams/members/:team_id", teamMembersControllers.getTeamMembers);

// get specific member in a team
teamMembersRoutes.get("/teams/members/:team_id/:user_id", teamMembersControllers.getTeamMemberController);

// invite member to a team
teamMembersRoutes.post("/teams/members/:team_id", teamMembersControllers.addTeamMemberController);

// update member role in a team
teamMembersRoutes.put("/teams/members/:team_id/:user_id", teamMembersControllers.updateTeamMemberRoleController);

// remove member from a team
teamMembersRoutes.delete("/teams/members/:team_id/:user_id", teamMembersControllers.removeTeamMemberController);

export default teamMembersRoutes;