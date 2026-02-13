import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';

const Layout = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:bg-gray-50';
    };

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md hidden md:block">
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-indigo-600">Study Planner</h1>
                </div>
                <nav className="mt-6 px-6 space-y-2">
                    <Link to="/" className={`block py-2.5 px-4 rounded transition duration-200 ${isActive('/')}`}>
                        Dashboard
                    </Link>
                    <Link to="/calendar" className={`block py-2.5 px-4 rounded transition duration-200 ${isActive('/calendar')}`}>
                        Calendar
                    </Link>
                    <Link to="/settings" className={`block py-2.5 px-4 rounded transition duration-200 ${isActive('/settings')}`}>
                        Settings
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="flex justify-between items-center p-6 bg-white shadow-sm md:hidden">
                    <h1 className="text-xl font-bold text-indigo-600">Study Planner</h1>
                    {/* Mobile menu button could go here */}
                </header>

                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
