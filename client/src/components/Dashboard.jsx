import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskList from './TaskList';
import TaskForm from './TaskForm';
import PomodoroTimer from './PomodoroTimer';

const API_BASE = import.meta.env.MODE === 'production' ? '' : 'http://localhost:5000';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchTasks = async () => {
        try {
            const res = await axios.get(`${API_BASE}/api/tasks`);
            setTasks(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching tasks:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async (title, date) => {
        try {
            const res = await axios.post(`${API_BASE}/api/tasks`, { title, date });
            setTasks([...tasks, res.data]);
        } catch (error) {
            console.error('Error adding task:', error);
        }
    };

    const toggleTask = async (id, completed) => {
        try {
            const res = await axios.put(`${API_BASE}/api/tasks/${id}`, { completed: !completed });
            setTasks(tasks.map(task => task.id === id ? res.data : task));
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const deleteTask = async (id) => {
        try {
            await axios.delete(`${API_BASE}/api/tasks/${id}`);
            setTasks(tasks.filter(task => task.id !== id));
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Task Section */}
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
                    <h2 className="text-3xl font-bold mb-2">Welcome Back!</h2>
                    <p className="opacity-90">You have {tasks.filter(t => !t.completed).length} pending tasks today.</p>
                </div>

                <TaskForm onAdd={addTask} />

                <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-gray-800">Your Tasks</h3>
                        <span className="text-sm text-gray-500">{tasks.length} total</span>
                    </div>
                    {loading ? (
                        <p className="text-center py-4 text-gray-500">Loading tasks...</p>
                    ) : (
                        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
                    )}
                </div>
            </div>

            {/* Sidebar Widgets (Timer) */}
            <div className="space-y-6">
                <PomodoroTimer />
            </div>
        </div>
    );
};

export default Dashboard;
