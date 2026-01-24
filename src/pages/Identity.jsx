import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { User, Edit2, Save, Shield, Clock, MapPin, Mail, Hash } from 'lucide-react';
import TiltCard from '../components/ui/TiltCard';

const Identity = () => {
    const { currentUser, isMockUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({
        displayName: currentUser?.displayName || 'Cadet',
        bio: 'Aspiring STEM specialist exploring the frontiers of science and technology.',
        location: 'Sector 7 (Earth-Prime)',
        role: 'Explorer Class'
    });

    const handleSave = () => {
        setIsEditing(false);
        // Logic to update context would go here in a real app
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8 flex items-center gap-4">
                <div className="p-3 bg-blue-500/20 rounded-2xl text-blue-500">
                    <User className="w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-3xl font-headings font-bold dark:text-white">Identity Matrix</h1>
                    <p className="text-gray-500 dark:text-gray-400">Personnel File & Configuration</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Card */}
                <TiltCard className="lg:col-span-1">
                    <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-8 flex flex-col items-center text-center h-full relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20"></div>

                        <div className="relative z-10 w-32 h-32 rounded-full border-4 border-white dark:border-obsidian p-1 bg-white dark:bg-black/50 overflow-hidden mb-4 shadow-xl">
                            <img src={currentUser?.photoURL} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                        </div>

                        <h2 className="text-2xl font-bold dark:text-white mb-1">{profile.displayName}</h2>
                        <span className="px-3 py-1 bg-neon-purple/20 text-neon-purple rounded-full text-xs font-bold mb-6">
                            {isMockUser ? 'SIMULATED ENTITY' : 'VERIFIED USER'}
                        </span>

                        <div className="w-full space-y-4 text-left">
                            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-black/20 rounded-xl">
                                <Mail className="w-5 h-5 text-gray-400" />
                                <div className="overflow-hidden">
                                    <p className="text-xs text-gray-500">Email</p>
                                    <p className="text-sm dark:text-white truncate">{currentUser?.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-black/20 rounded-xl">
                                <Hash className="w-5 h-5 text-gray-400" />
                                <div>
                                    <p className="text-xs text-gray-500">UID</p>
                                    <p className="text-sm dark:text-white font-mono">{currentUser?.uid?.slice(0, 10)}...</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-black/20 rounded-xl">
                                <Shield className="w-5 h-5 text-gray-400" />
                                <div>
                                    <p className="text-xs text-gray-500">Clearance</p>
                                    <p className="text-sm dark:text-white font-mono">LEVEL_1_ALPHA</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </TiltCard>

                {/* Details & Settings */}
                <div className="lg:col-span-2 space-y-6">
                    <TiltCard>
                        <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-8 relative">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold dark:text-white">Profile Details</h3>
                                {!isEditing ? (
                                    <button onClick={() => setIsEditing(true)} className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg transition">
                                        <Edit2 className="w-5 h-5 text-gray-500" />
                                    </button>
                                ) : (
                                    <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 bg-neon-cyan text-black font-bold rounded-lg hover:bg-neon-cyan/80 transition">
                                        <Save className="w-4 h-4" />
                                        Save
                                    </button>
                                )}
                            </div>

                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-2">Display Name</label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={profile.displayName}
                                                onChange={e => setProfile({ ...profile, displayName: e.target.value })}
                                                className="w-full p-3 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-1 focus:ring-neon-cyan outline-none dark:text-white"
                                            />
                                        ) : (
                                            <div className="p-3 bg-gray-50 dark:bg-black/20 rounded-xl dark:text-white font-medium">
                                                {profile.displayName}
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-2">Role / Class</label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={profile.role}
                                                onChange={e => setProfile({ ...profile, role: e.target.value })}
                                                className="w-full p-3 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-1 focus:ring-neon-cyan outline-none dark:text-white"
                                            />
                                        ) : (
                                            <div className="p-3 bg-gray-50 dark:bg-black/20 rounded-xl dark:text-white font-medium">
                                                {profile.role}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-2">Bio / Mission Statement</label>
                                    {isEditing ? (
                                        <textarea
                                            rows="3"
                                            value={profile.bio}
                                            onChange={e => setProfile({ ...profile, bio: e.target.value })}
                                            className="w-full p-3 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-1 focus:ring-neon-cyan outline-none dark:text-white"
                                        />
                                    ) : (
                                        <div className="p-3 bg-gray-50 dark:bg-black/20 rounded-xl dark:text-white text-sm leading-relaxed">
                                            {profile.bio}
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center gap-2 text-xs text-gray-400 pt-4 border-t border-gray-200 dark:border-white/10">
                                    <MapPin className="w-3 h-3" />
                                    {profile.location}
                                </div>
                            </div>
                        </div>
                    </TiltCard>

                    {/* History Log */}
                    <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-6">
                        <h3 className="font-bold dark:text-white mb-4 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-gray-400" />
                            Recent Activity Log
                        </h3>
                        <div className="space-y-4">
                            {[
                                { action: 'Simulation Completed', detail: 'Nexus AI: Quantum Physicist', time: '2 hours ago', xp: '+120' },
                                { action: 'Quiz Mastered', detail: 'STEM Arcade: Physics 101', time: '5 hours ago', xp: '+80' },
                                { action: 'System Login', detail: 'Biometric verified', time: '1 day ago', xp: '' },
                            ].map((log, i) => (
                                <div key={i} className="flex items-center justify-between p-3 hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition cursor-default">
                                    <div>
                                        <p className="text-sm font-bold dark:text-white">{log.action}</p>
                                        <p className="text-xs text-gray-400">{log.detail}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-neon-cyan font-bold text-sm block">{log.xp}</span>
                                        <span className="text-xs text-gray-500">{log.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Identity;
