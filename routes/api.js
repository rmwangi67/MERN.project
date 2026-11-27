const express = require('express');
const router = express.Router();
const Todo = require('../models/todo');

// GET all todos
router.get('/todos', (req, res, next) => {
    Todo.find({})
        .then(data => res.json(data))
        .catch(next);
});

// POST a new todo
router.post('/todos', (req, res, next) => {
    if (req.body.action) {
        Todo.create(req.body)
            .then(data => res.json(data))
            .catch(next);
    } else {
        res.json({
            error: 'The input field is empty'
        });
    }
});

// DELETE a todo
router.delete('/todos/:id', (req, res, next) => {
    Todo.findOneAndDelete({ _id: req.params.id })
        .then(data => res.json(data))
        .catch(next);
});

module.exports = router;
