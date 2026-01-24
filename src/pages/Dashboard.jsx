import React from 'react';
import TiltCard from '../components/ui/TiltCard';
import { useAuth } from '../contexts/AuthContext';
import { Zap, Trophy, Target, Clock, ArrowUpRight, Brain, Gamepad2, ScanLine } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { currentUser } = useAuth();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 content-start">

            {/* Welcome / Main Status */}
            <div className="col-span-1 md:col-span-2 relative h-48 rounded-3xl overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-indigo-600 opacity-90 transition-opacity group-hover:opacity-100"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <div className="relative z-10 p-8 text-white h-full flex flex-col justify-center">
                    <h2 className="text-3xl font-headings font-bold mb-2">Identify Your Potential</h2>
                    <p className="opacity-90 max-w-md">Nexus AI is ready to analyze your academic profile and predict your optimal career trajectory.</p>
                    <Link to="/nexus" className="mt-4 px-6 py-2 bg-white text-neon-purple rounded-full font-bold w-max hover:bg-opacity-90 transition flex items-center gap-2">
                        Initialize Sequence <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>
                {/* Decorative */}
                <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/20 rounded-full blur-3xl"></div>
            </div>

            {/* Rank Card */}
            <TiltCard className="col-span-1 bg-white dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-3xl p-6 shadow-xl">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-neon-cyan/20 rounded-2xl text-neon-cyan">
                        <Trophy className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-xs font-bold">TOP 10%</span>
                </div>
                <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Current Rank</h3>
                <p className="text-3xl font-bold dark:text-white mt-1">{currentUser?.stats?.rank || 'Cadet'}</p>
                <div className="mt-6">
                    <div className="flex justify-between text-xs mb-2 dark:text-gray-400">
                        <span>Next: Officer</span>
                        <span>75%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-neon-cyan to-green-400 rounded-full"></div>
                    </div>
                </div>
            </TiltCard>

            {/* XP Card */}
            <TiltCard className="col-span-1 bg-white dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-3xl p-6 shadow-xl">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-neon-purple/20 rounded-2xl text-neon-purple">
                        <Zap className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 bg-neon-purple/20 text-neon-purple rounded-full text-xs font-bold">+240 XP</span>
                </div>
                <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Experience</h3>
                <p className="text-3xl font-bold dark:text-white mt-1">{currentUser?.stats?.xp || 0}</p>
                <div className="mt-4 text-xs dark:text-gray-400">
                    Last session: STEM Arcade
                </div>
            </TiltCard>

            {/* Quick Actions Row */}
            <div className="col-span-1 md:col-span-2 lg:col-span-3 grid grid-cols-3 gap-4">
                <Link to="/arcade" className="relative h-40 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-6 hover:bg-gray-50 dark:hover:bg-white/10 transition group overflow-hidden">
                    <Gamepad2 className="w-8 h-8 text-pink-500 mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="font-bold text-xl dark:text-white">STEM Arcade</h3>
                    <p className="text-sm text-gray-400 mt-2">Test your knowledge with gamified quizzes.</p>
                    <div className="absolute right-0 bottom-0 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Gamepad2 className="w-32 h-32 -mr-6 -mb-6" />
                    </div>
                </Link>

                <Link to="/scan" className="relative h-40 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-6 hover:bg-gray-50 dark:hover:bg-white/10 transition group overflow-hidden">
                    <ScanLine className="w-8 h-8 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="font-bold text-xl dark:text-white">Neuro-Scan</h3>
                    <p className="text-sm text-gray-400 mt-2">Upload PDFs for AI-powered analysis.</p>
                    <div className="absolute right-0 bottom-0 opacity-10 group-hover:opacity-20 transition-opacity">
                        <ScanLine className="w-32 h-32 -mr-6 -mb-6" />
                    </div>
                </Link>

                <Link to="/nexus" className="relative h-40 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-6 hover:bg-gray-50 dark:hover:bg-white/10 transition group overflow-hidden">
                    <Brain className="w-8 h-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="font-bold text-xl dark:text-white">Nexus AI</h3>
                    <p className="text-sm text-gray-400 mt-2">Career Architect simulation.</p>
                    <div className="absolute right-0 bottom-0 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Brain className="w-32 h-32 -mr-6 -mb-6" />
                    </div>
                </Link>
            </div>

            {/* Activity Feed */}
            <div className="col-span-1 lg:col-span-4 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-6">
                <h3 className="font-bold text-lg dark:text-white mb-4">Recent Transmission Logs</h3>
                <div className="space-y-4">
                    {[1, 2, 3].map((_, i) => (
                        <div key={i} className="flex items-center gap-4 p-3 hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition">
                            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                                <Clock className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium dark:text-white">Completed 'Quantum Basics' Module</p>
                                <p className="text-xs text-gray-400">2 hours ago</p>
                            </div>
                            <div className="text-neon-cyan font-bold text-sm">+50 XP</div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
