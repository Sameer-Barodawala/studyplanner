import React from 'react';

const TaskList = ({ tasks, onToggle, onDelete }) => {
    if (tasks.length === 0) {
        return (
            <div className="text-center py-10 text-gray-400">
                <p>No tasks yet. Add one to get started!</p>
            </div>
        );
    }

    return (
        <ul className="space-y-3">
            {tasks.map((task) => (
                <li
                    key={task.id}
                    className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${task.completed ? 'bg-gray-50 border-gray-100' : 'bg-white border-gray-200 hover:border-indigo-300'
                        }`}
                >
                    <div className="flex items-center space-x-3 overflow-hidden">
                        <button
                            onClick={() => onToggle(task.id, task.completed)}
                            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200 ${task.completed ? 'bg-indigo-500 border-indigo-500' : 'border-gray-300 hover:border-indigo-500'
                                }`}
                        >
                            {task.completed && (
                                <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                </svg>
                            )}
                        </button>
                        <div className="flex flex-col">
                            <span className={`truncate text-gray-800 font-medium ${task.completed ? 'line-through text-gray-400' : ''}`}>
                                {task.title}
                            </span>
                            {task.date && (
                                <span className={`text-xs ${task.completed ? 'text-gray-300' : 'text-gray-500'}`}>
                                    Due: {new Date(task.date).toLocaleDateString()}
                                </span>
                            )}
                        </div>
                    </div>

                    <button
                        onClick={() => onDelete(task.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        title="Delete Task"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </li>
            ))}
        </ul>
    );
};

export default TaskList;
