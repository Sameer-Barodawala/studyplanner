import React, { useState } from 'react';
import axios from 'axios';

const API_BASE = import.meta.env.MODE === 'production' ? '' : 'http://localhost:5000';

const Settings = () => {
    const [clearing, setClearing] = useState(false);
    const [message, setMessage] = useState('');

    const handleClearData = async () => {
        if (!confirm('Are you sure you want to delete ALL tasks? This cannot be undone.')) return;

        setClearing(true);
        try {
            await axios.delete(`${API_BASE}/api/tasks`);
            setMessage('All tasks deleted successfully.');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error('Error clearing data:', error);
            setMessage('Error clearing data.');
        } finally {
            setClearing(false);
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Settings</h2>

            <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Data Management</h3>
                <p className="text-gray-600 mb-4">
                    Clear all your saved tasks. This action is irreversible.
                </p>
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleClearData}
                        disabled={clearing}
                        className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 font-medium px-6 py-2 rounded-lg transition-colors disabled:opacity-50"
                    >
                        {clearing ? 'Clearing...' : 'Clear All Data'}
                    </button>
                    {message && <span className="text-green-600 text-sm">{message}</span>}
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Pomodoro Settings</h3>
                <p className="text-gray-500 italic">Coming soon: Customize your focus and break durations.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">About</h3>
                <p className="text-gray-600">
                    Study Planner v1.0 <br />
                    Built with React, Express, and Tailwind CSS.
                </p>
            </div>
        </div>
    );
};

export default Settings;
