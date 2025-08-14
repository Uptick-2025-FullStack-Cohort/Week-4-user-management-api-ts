import { Request, Response } from 'express';
import User, { IUser } from '../models/User';

// Create a new user
export const createUser = async (req: Request, res: Response): Promise<Response> => {
  try {
    const userData: IUser = req.body;
    const user = await User.create(userData);
    return res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: user,
    });
  } catch (error: any) {
    console.error('Error creating user:', error);
    return res.status(400).json({
      success: false,
      message: error.message || 'Failed to create user',
      error: error.code === 11000 ? 'Duplicate email' : error.message, // Handle duplicate key error
    });
  }
};

// Get all users
export const getAllUsers = async (req: Request, res: Response): Promise<Response> => {
  try {
    const users = await User.find({});
    return res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error: any) {
    console.error('Error fetching users:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch users',
      error: error.message,
    });
  }
};

// Get user by ID
export const getUserById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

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
  } catch (error: any) {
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

// Update user
export const updateUser = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const userData: Partial<IUser> = req.body;

    const user = await User.findByIdAndUpdate(id, userData, { new: true, runValidators: true });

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
  } catch (error: any) {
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

// Delete user
export const deleteUser = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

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
  } catch (error: any) {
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