"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.getAllUsers = exports.createUser = void 0;
const User_1 = __importDefault(require("../models/User"));
// Create a new user
const createUser = async (req, res) => {
    try {
        const userData = req.body;
        const user = await User_1.default.create(userData);
        return res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: user,
        });
    }
    catch (error) {
        console.error('Error creating user:', error);
        return res.status(400).json({
            success: false,
            message: error.message || 'Failed to create user',
            error: error.code === 11000 ? 'Duplicate email' : error.message, // Handle duplicate key error
        });
    }
};
exports.createUser = createUser;
// Get all users
const getAllUsers = async (req, res) => {
    try {
        const users = await User_1.default.find({});
        return res.status(200).json({
            success: true,
            count: users.length,
            data: users,
        });
    }
    catch (error) {
        console.error('Error fetching users:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch users',
            error: error.message,
        });
    }
};
exports.getAllUsers = getAllUsers;
// Get user by ID
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User_1.default.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: `User with ID ${id} not found`,
            });
        }
        return res.status(200).json({
            success: true,
            data: user,
        });
    }
    catch (error) {
        console.error('Error fetching user:', error);
        // Handle invalid ID format for MongoDB
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid User ID format',
                error: error.message,
            });
        }
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch user',
            error: error.message,
        });
    }
};
exports.getUserById = getUserById;
// Update user
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const userData = req.body;
        const user = await User_1.default.findByIdAndUpdate(id, userData, { new: true, runValidators: true });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: `User with ID ${id} not found`,
            });
        }
        return res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: user,
        });
    }
    catch (error) {
        console.error('Error updating user:', error);
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid User ID format',
                error: error.message,
            });
        }
        return res.status(400).json({
            success: false,
            message: error.message || 'Failed to update user',
            error: error.code === 11000 ? 'Duplicate email' : error.message,
        });
    }
};
exports.updateUser = updateUser;
// Delete user
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User_1.default.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: `User with ID ${id} not found`,
            });
        }
        return res.status(200).json({
            success: true,
            message: 'User deleted successfully',
        });
    }
    catch (error) {
        console.error('Error deleting user:', error);
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid User ID format',
                error: error.message,
            });
        }
        return res.status(500).json({
            success: false,
            message: 'Failed to delete user',
            error: error.message,
        });
    }
};
exports.deleteUser = deleteUser;
