const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Todo = require('../models/todo');

// Validate Todo input
function validateTodo(action) {
  return typeof action === 'string' &&
    action.trim().length > 0 &&
    action.trim().length <= 200;
}

// Validate MongoDB document ID
function validId(id) {
  return /^[0-9a-fA-F]{24}$/.test(id);
}

// GET all Todos
router.get('/todos', async (req, res) => {
  try {
    const todos = await Todo.find();
    return res.status(200).json(todos);
  } catch (error) {
    console.error('GET Todos error:', error);
    return res.status(500).json({
      error: 'Unable to retrieve Todos'
    });
  }
});

// POST a new Todo
router.post('/todos', async (req, res) => {
  try {
    const action = req.body?.action;

    if (!validateTodo(action)) {
      return res.status(400).json({
        error: 'Todo must contain 1 to 200 characters'
      });
    }

    const todo = await Todo.create({
      action: action.trim()
    });

    return res.status(201).json(todo);
  } catch (error) {
    console.error('POST Todo error:', error);
    return res.status(500).json({
      error: 'Unable to create Todo'
    });
  }
});

// PUT update an existing Todo
router.put('/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!validId(id)) {
      return res.status(400).json({
        error: 'Invalid Todo ID'
      });
    }

    const action = req.body?.action;

    if (!validateTodo(action)) {
      return res.status(400).json({
        error: 'Todo must contain 1 to 200 characters'
      });
    }

    const todo = await Todo.findByIdAndUpdate(
      id,
      { action: action.trim() },
      { new: true, runValidators: true }
    );

    if (!todo) {
      return res.status(404).json({
        error: 'Todo not found'
      });
    }

    return res.status(200).json(todo);
  } catch (error) {
    console.error('PUT Todo error:', error);
    return res.status(500).json({
      error: 'Unable to update Todo'
    });
  }
});

// DELETE an existing Todo
router.delete('/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!validId(id)) {
      return res.status(400).json({
        error: 'Invalid Todo ID'
      });
    }

    const todo = await Todo.findByIdAndDelete(id);

    if (!todo) {
      return res.status(404).json({
        error: 'Todo not found'
      });
    }

    return res.status(200).json(todo);
  } catch (error) {
    console.error('DELETE Todo error:', error);
    return res.status(500).json({
      error: 'Unable to delete Todo'
    });
  }
});

module.exports = router;
