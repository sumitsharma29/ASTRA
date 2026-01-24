import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Sun, Moon, LogOut } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const MainLayout = () => {
    const { toggleTheme, isDark } = useTheme();
    const { currentUser, logout, isMockUser } = useAuth();
    const location = useLocation();

    return (
        <div className="min-h-screen bg-ceramic dark:bg-obsidian transition-colors duration-300 font-body">
            <Sidebar />

            <main className="ml-20 lg:ml-64 min-h-screen p-6 lg:p-10 relative overflow-hidden">
                {/* Header / Top Bar */}
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-headings font-bold text-gray-900 dark:text-white">
                            Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">{currentUser?.displayName || 'Traveler'}</span>
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400">Welcome back to ASTRA.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-3 rounded-full bg-white/10 dark:bg-black/20 hover:bg-black/5 dark:hover:bg-white/10 backdrop-blur-md border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 transition-colors"
                        >
                            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-white/10">
                            <img
                                src={currentUser?.photoURL || 'https://via.placeholder.com/40'}
                                alt="Avatar"
                                className="w-10 h-10 rounded-full border-2 border-neon-cyan p-0.5 object-cover"
                            />
                            <button
                                onClick={logout}
                                className="hidden lg:flex items-center gap-2 text-sm text-red-500 hover:text-red-400 font-medium transition-colors"
                            >
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        </div>
                    </div>
                </header>

                {/* Content Outlet with Transition */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="relative z-10"
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>

                {/* Background Elements */}
                {/* We can add particle effects here later */}
            </main>
        </div>
    );
};

export default MainLayout;
