import { Context, Hono } from "hono";
import * as teamController from "./team.controller.js";

const teamRoutes = new Hono();

teamRoutes.get("/teams", teamController.getAllTeams);

teamRoutes.get("/teams/:id", teamController.getTeamById);

teamRoutes.get("/teams/owner/:owner_id", teamController.getTeamsByOwnerId);

teamRoutes.post("/teams", teamController.createTeam);

teamRoutes.delete("/teams/:id", teamController.deleteTeam);

export default teamRoutes;
