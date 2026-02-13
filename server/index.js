const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory data store
let tasks = [
    { id: 1, title: 'Complete Math Homework', completed: false, pomodoroCount: 0 },
    { id: 2, title: 'Read History Chapter 5', completed: true, pomodoroCount: 2 },
];

// Routes

// GET /api/tasks - Retrieve all tasks
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// POST /api/tasks - Create a new task
app.post('/api/tasks', (req, res) => {
    const { title, date } = req.body;
    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }
    const newTask = {
        id: Date.now(),
        title,
        date: date || null, // format: YYYY-MM-DD
        completed: false,
        pomodoroCount: 0
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT /api/tasks/:id - Update a task (toggle completion or update details)
app.put('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { title, completed, pomodoroCount, date } = req.body;

    const taskIndex = tasks.findIndex(t => t.id == id);
    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }

    const updatedTask = { ...tasks[taskIndex] };
    if (title !== undefined) updatedTask.title = title;
    if (completed !== undefined) updatedTask.completed = completed;
    if (pomodoroCount !== undefined) updatedTask.pomodoroCount = pomodoroCount;
    if (date !== undefined) updatedTask.date = date;

    tasks[taskIndex] = updatedTask;
    res.json(updatedTask);
});

// DELETE /api/tasks - Clear all tasks (Settings feature)
app.delete('/api/tasks', (req, res) => {
    tasks = [];
    res.status(204).send();
});

// DELETE /api/tasks/:id - Delete a task
app.delete('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    tasks = tasks.filter(t => t.id != id);
    res.status(204).send();
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
