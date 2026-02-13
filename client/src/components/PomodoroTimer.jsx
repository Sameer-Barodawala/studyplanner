import React, { useState, useEffect } from 'react';

const PomodoroTimer = () => {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('focus'); // 'focus' or 'rest'

    useEffect(() => {
        let interval = null;

        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prevTime) => prevTime - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            // Play sound logic here if implemented
        }

        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const toggleTimer = () => {
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setIsActive(false);
        setTimeLeft(newMode === 'focus' ? 25 * 60 : 5 * 60);
    };

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const progress = ((mode === 'focus' ? 25 * 60 : 5 * 60) - timeLeft) / (mode === 'focus' ? 25 * 60 : 5 * 60) * 100;

    return (
        <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col items-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Pomodoro Timer
            </h3>

            <div className="flex gap-2 mb-6">
                <button
                    onClick={() => switchMode('focus')}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${mode === 'focus' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:bg-gray-100'
                        }`}
                >
                    Focus
                </button>
                <button
                    onClick={() => switchMode('rest')}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${mode === 'rest' ? 'bg-green-100 text-green-700' : 'text-gray-500 hover:bg-gray-100'
                        }`}
                >
                    Short Break
                </button>
            </div>

            <div className="relative w-48 h-48 flex items-center justify-center">
                {/* Simple progress ring SVG or just styled text */}
                <div className="absolute inset-0 rounded-full border-4 border-gray-100"></div>
                <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                    <circle
                        className={`${mode === 'focus' ? 'text-indigo-500' : 'text-green-500'} transition-all duration-1000 ease-linear`}
                        strokeWidth="4"
                        strokeDasharray={2 * Math.PI * 92} // 2 * pi * r (approx 45% radius of 48 unit box?? no, r is ~ 46% of width)
                        strokeDashoffset={(2 * Math.PI * 92) * (1 - progress / 100)}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r="92"
                        cx="96"
                        cy="96"
                        style={{
                            // SVG viewBox is 0 0 192 192 implied if w-48 (12rem = 192px)
                            // But tailwind w-48 is 12rem = 192px. 
                            // Let's rely on standard text for now if SVG is complex to center without viewBox
                        }}
                    />
                </svg>
                {/* Fallback simple circle border for now, SVG above might be tricky with responsive units without viewBox */}
                <div className={`w-40 h-40 rounded-full border-4 ${mode === 'focus' ? 'border-indigo-100' : 'border-green-100'} flex items-center justify-center relative bg-gray-50`}>
                    <span className={`text-4xl font-bold font-mono ${mode === 'focus' ? 'text-indigo-600' : 'text-green-600'}`}>
                        {formatTime(timeLeft)}
                    </span>
                </div>
            </div>

            <div className="flex gap-4 mt-8">
                <button
                    onClick={toggleTimer}
                    className={`w-28 py-2.5 rounded-lg font-medium text-white shadow-sm transition-transform hover:scale-105 active:scale-95 ${isActive ? 'bg-amber-500 hover:bg-amber-600' : (mode === 'focus' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-green-600 hover:bg-green-700')
                        }`}
                >
                    {isActive ? 'Pause' : 'Start'}
                </button>
                <button
                    onClick={resetTimer}
                    className="w-28 py-2.5 rounded-lg font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                    Reset
                </button>
            </div>
        </div>
    );
};

export default PomodoroTimer;
