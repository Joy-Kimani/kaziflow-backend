import { type Context, Hono } from "hono";
import * as teamController from "./team.controller.js";

const teamRoutes = new Hono();
//get all teams for current user
teamRoutes.get("/teams", teamController.getUserTeams);

//get single team
teamRoutes.get("/teams/:id", teamController.getTeamById);

//create team
teamRoutes.post("/teams", teamController.createTeam);

//update team name
teamRoutes.put("/teams/:id", teamController.updateTeam);

//delete team
teamRoutes.delete("/teams/:id", teamController.deleteTeam);

export default teamRoutes;
