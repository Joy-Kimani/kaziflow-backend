import {Hono} from 'hono'
import * as userControllers from './user.controller.js'

const userRoutes = new Hono()

// Get all users
userRoutes.get('/users', userControllers.getAllUsers)

// Get user by user_id
userRoutes.get('/users/:id', userControllers.getUserById)

// Update user by user_id
userRoutes.put('/users/:id', userControllers.updateUser)

// Delete user by user_id
userRoutes.delete('/users/:id', userControllers.deleteUser)

export default userRoutes