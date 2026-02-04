import Task from '../models/Task.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    
    if (!title || title.trim().length === 0) {
      return errorResponse(res, 400, 'Title is required');
    }
    
    const task = await Task.create({
      title,
      description: description || '',
      status: status || 'pending',
      userId: req.user.id
    });
    
    return successResponse(res, 201, 'Task created successfully', { task });
  } catch (error) {
    next(error);
  }
};

export const getTasks = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    
    const query = { userId: req.user.id };
    
    if (status && ['pending', 'completed'].includes(status)) {
      query.status = status;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const tasks = await Task.find(query).sort({ createdAt: -1 });
    
    return successResponse(res, 200, 'Tasks retrieved successfully', { 
      tasks,
      count: tasks.length
    });
  } catch (error) {
    next(error);
  }
};

export const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const task = await Task.findOne({ _id: id, userId: req.user.id });
    
    if (!task) {
      return errorResponse(res, 404, 'Task not found');
    }
    
    return successResponse(res, 200, 'Task retrieved successfully', { task });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (status !== undefined) {
      if (!['pending', 'completed'].includes(status)) {
        return errorResponse(res, 400, 'Invalid status. Must be pending or completed');
      }
      updateData.status = status;
    }
    
    if (Object.keys(updateData).length === 0) {
      return errorResponse(res, 400, 'No fields to update');
    }
    
    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!task) {
      return errorResponse(res, 404, 'Task not found');
    }
    
    return successResponse(res, 200, 'Task updated successfully', { task });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const task = await Task.findOneAndDelete({ _id: id, userId: req.user.id });
    
    if (!task) {
      return errorResponse(res, 404, 'Task not found');
    }
    
    return successResponse(res, 200, 'Task deleted successfully');
  } catch (error) {
    next(error);
  }
};
