import type { Context } from "hono";
import * as teamMemberService from "./teamMembers.service.js";
import { sendNotificationEmail } from "../mailer/mailer.js";
import { getUserByIdService } from "../users/user.service.js";
import { getTeamById } from "../teams/team.service.js";

// UUID validator
const UUID_REGEX =/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isValidUUID = (id: string) => UUID_REGEX.test(id);

// Get all members of a team
export const getTeamMembers = async (c: Context) => {
  try {
    const team_id = c.req.param("team_id");

    if (!team_id || !isValidUUID(team_id)) {
      return c.json({ error: "Invalid team_id" }, 400);
    }

    const members = await teamMemberService.getTeamMembers(team_id);

    return c.json(members);
  } catch (error) {
    console.error("Error fetching team members:", error);
    return c.json({ error: "Failed to fetch team members" }, 500);
  }
};

// Get specific member in a team
export const getTeamMemberController = async (c:Context) => {
  try{
    const team_id = c.req.param("team_id");
    const user_id = c.req.param("user_id");

    if (!team_id || !isValidUUID(team_id) || !user_id || !isValidUUID(user_id)) {
      return c.json({ error: "Invalid team_id or user_id" }, 400);
    }
    const member = await teamMemberService.getTeamMember(team_id, user_id);
    if (!member) {
      return c.json({ error: "Team member not found" }, 404);
    }
    return c.json(member);
  } catch(error){
    console.error("Error fetching team member:", error);
    return c.json({ error: "Failed to fetch team member" }, 500);
  }
}

// invite member to a team
export const addTeamMemberController = async (c: Context) => {
  try {
    const team_id = c.req.param("team_id");
    const { user_id, role } = await c.req.json();
    // Validate inputs
    if (!team_id || !isValidUUID(team_id) || !user_id || !isValidUUID(user_id)) {
      return c.json({ error: "Invalid team_id or user_id" }, 400);
    }
    // Add member first
    const newMember = await teamMemberService.addTeamMember(team_id, user_id, role);
    // Fetch user details for email notification
    const user = await getUserByIdService(user_id);   
    if (!user) {
      return c.json({ error: "User not found" }, 404);
    }
    const { email, first_name } = user;
    //fetch team name
    const team = await getTeamById(team_id); 
    const teamName = team?.name || "your team";
    // Send notification email
    const emailResult = await sendNotificationEmail(
      email,
      first_name,
      "Team Invitation",
      `Hello ${first_name},\n\nYou have been added to the team "${teamName}" on KaziFlow. Log in to get started.`
    );
    console.log("Email result:", emailResult);
    return c.json(newMember, 201);
  } catch (error) {
    console.error("Error adding team member:", error);
    return c.json({ error: "Failed to add team member" }, 500);
  }
};

//update team member role
export const updateTeamMemberRoleController = async(c:Context) => {
  try{
    const team_id = c.req.param("team_id");
    const user_id = c.req.param("user_id");
    const { role } = await c.req.json();

    if (!team_id || !isValidUUID(team_id) || !user_id || !isValidUUID(user_id)) {
      return c.json({ error: "Invalid team_id or user_id" }, 400);
    }
    const updatedMember = await teamMemberService.updateTeamMemberRole(team_id, user_id, role);
    if (!updatedMember) {
      return c.json({ error: "Team member not found" }, 404);
    }
    return c.json(updatedMember);
  } catch(error) {
    console.error("Error updating team member role:", error);
    return c.json({ error: "Failed to update team member role" }, 500);
  };
};

//remove team member
export const removeTeamMemberController = async(c:Context) => {
  try{
    const team_id = c.req.param("team_id");
    const user_id = c.req.param("user_id");

    if (!team_id || !isValidUUID(team_id) || !user_id || !isValidUUID(user_id)) {
      return c.json({ error: "Invalid team_id or user_id" }, 400);
    }
    await teamMemberService.removeTeamMember(team_id, user_id);
    return c.json({ message: "Team member removed successfully" });
  } catch(error) {
    console.error("Error removing team member:", error);
    return c.json({ error: "Failed to remove team member" }, 500);
  };
};