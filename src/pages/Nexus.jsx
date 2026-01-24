import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Cpu, CheckCircle, AlertCircle, ArrowRight, Save } from 'lucide-react';
import TiltCard from '../components/ui/TiltCard';

const Nexus = () => {
    const [step, setStep] = useState('input'); // input, processing, result
    const [logs, setLogs] = useState([]);
    const [progress, setProgress] = useState(0);
    const scrollRef = useRef(null);

    // Form State
    const [formData, setFormData] = useState({
        subjects: '',
        interests: '',
        strengths: ''
    });

    // Simulation Logic
    useEffect(() => {
        if (step === 'processing') {
            const sequence = [
                { msg: 'Initializing Nexus Core...', time: 500 },
                { msg: 'Parsing Academic Data...', time: 1000 },
                { msg: 'Connecting to Career Database (Node-7)...', time: 1800 },
                { msg: 'Analyzing Neural Patterns...', time: 2600 },
                { msg: 'Detected High Aptitude: Logical Reasoning', time: 3200 },
                { msg: 'Simulating Future Trajectories...', time: 4000 },
                { msg: 'Optimizing Roadmap...', time: 4800 },
                { msg: 'Simulation Complete.', time: 5500 },
            ];

            let timeouts = [];

            sequence.forEach(({ msg, time }) => {
                timeouts.push(setTimeout(() => {
                    setLogs(prev => [...prev, `> ${msg}`]);
                    setProgress(prev => prev + 12);
                }, time));
            });

            timeouts.push(setTimeout(() => {
                setStep('result');
            }, 6000));

            return () => timeouts.forEach(clearTimeout);
        }
    }, [step]);

    // Auto-scroll logs
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep('processing');
        setLogs([]);
        setProgress(0);
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8 flex items-center gap-4">
                <div className="p-3 bg-neon-purple/20 rounded-2xl text-neon-purple">
                    <Cpu className="w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-3xl font-headings font-bold dark:text-white">Nexus AI</h1>
                    <p className="text-gray-500 dark:text-gray-400">Career Architecture Simulation</p>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {step === 'input' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        <TiltCard className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-8 backdrop-blur-xl">
                            <h2 className="text-xl font-bold dark:text-white mb-6">Input Parameters</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-2">Academic Strengths (Subjects)</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Physics, Calculus, Computer Science"
                                        className="w-full p-4 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:border-neon-purple focus:ring-1 focus:ring-neon-purple outline-none dark:text-white transition-all"
                                        value={formData.subjects}
                                        onChange={e => setFormData({ ...formData, subjects: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-2">Interests & Hobbies</label>
                                    <textarea
                                        required
                                        placeholder="e.g. Robotics, Gaming, Space Exploration"
                                        rows="3"
                                        className="w-full p-4 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:border-neon-purple focus:ring-1 focus:ring-neon-purple outline-none dark:text-white transition-all"
                                        value={formData.interests}
                                        onChange={e => setFormData({ ...formData, interests: e.target.value })}
                                    ></textarea>
                                </div>
                                <button type="submit" className="w-full py-4 bg-gradient-to-r from-neon-purple to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:shadow-neon-purple/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                                    <Terminal className="w-5 h-5" />
                                    Initiate Simulation
                                </button>
                            </form>
                        </TiltCard>

                        <div className="hidden lg:flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-neon-purple/20 blur-[100px] rounded-full"></div>
                            <img src="https://illustrations.popsy.co/amber/surr-working.svg" alt="Illustration" className="relative z-10 w-3/4 drop-shadow-2xl opacity-90" />
                        </div>
                    </motion.div>
                )}

                {step === 'processing' && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        className="w-full max-w-3xl mx-auto"
                    >
                        <div className="bg-black rounded-3xl border border-gray-800 shadow-2xl overflow-hidden font-mono">
                            <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <span className="ml-2 text-xs text-gray-500">nexus_core.exe — Running</span>
                            </div>
                            <div ref={scrollRef} className="p-6 h-96 overflow-y-auto text-green-400 space-y-2">
                                {logs.map((log, i) => (
                                    <div key={i} className="animate-pulse">{log}</div>
                                ))}
                                <div className="animate-bounce">_</div>
                            </div>
                            <div className="bg-gray-900 p-4 border-t border-gray-800">
                                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-green-500"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${Math.min(progress, 100)}%` }}
                                    ></motion.div>
                                </div>
                                <div className="mt-2 text-right text-xs text-gray-400">{Math.min(Math.round(progress), 100)}% PROCESSING</div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {step === 'result' && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                    >
                        {/* Main Result */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 border border-neon-cyan/30 rounded-3xl p-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-32 bg-neon-cyan/10 blur-[80px] rounded-full"></div>
                                <h2 className="text-3xl font-headings font-bold dark:text-white mb-2">Match Found: Quantum Physicist</h2>
                                <p className="text-gray-500 dark:text-gray-300 mb-6">Based on your aptitude for Physics and Logical Reasoning, you are ideally suited for research in Quantum Mechanics.</p>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                                    <div className="bg-white/5 rounded-xl p-4 text-center">
                                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Match Rate</p>
                                        <p className="text-2xl font-bold text-green-400">98%</p>
                                    </div>
                                    <div className="bg-white/5 rounded-xl p-4 text-center">
                                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Growth</p>
                                        <p className="text-2xl font-bold text-neon-cyan">+12% / yr</p>
                                    </div>
                                    <div className="bg-white/5 rounded-xl p-4 text-center">
                                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Avg Salary</p>
                                        <p className="text-2xl font-bold text-neon-purple">$140k</p>
                                    </div>
                                </div>

                                <button className="px-6 py-3 bg-white dark:bg-white/10 dark:hover:bg-white/20 text-gray-900 dark:text-white font-bold rounded-xl transition flex items-center gap-2">
                                    <Save className="w-4 h-4" />
                                    Save to Roadmap
                                </button>
                            </div>

                            {/* Roadmap Steps */}
                            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-6">
                                <h3 className="font-bold dark:text-white mb-4">Recommended Trajectory</h3>
                                <div className="space-y-6 relative">
                                    <div className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-gray-200 dark:bg-white/10"></div>
                                    {[
                                        { title: 'Advanced Calculus', type: 'Course', status: 'Pending' },
                                        { title: 'Intro to Quantum Mechanics', type: 'Course', status: 'Locked' },
                                        { title: 'Internship at CERN', type: 'Milestone', status: 'Locked' },
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-4 relative">
                                            <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 border-4 border-white dark:border-obsidian flex-shrink-0 z-10"></div>
                                            <div>
                                                <h4 className="font-bold dark:text-white">{item.title}</h4>
                                                <span className="text-xs px-2 py-0.5 rounded bg-gray-200 dark:bg-white/10 text-gray-500">{item.type}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Info */}
                        <div className="space-y-6">
                            <TiltCard className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-6">
                                <h3 className="font-bold dark:text-white mb-4">Related Careers</h3>
                                <ul className="space-y-3">
                                    {['Data Scientist', 'Aerospace Engineer', 'Robotics Specialist'].map(job => (
                                        <li key={job} className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-neon-cyan transition cursor-pointer">
                                            <ArrowRight className="w-4 h-4" />
                                            {job}
                                        </li>
                                    ))}
                                </ul>
                            </TiltCard>
                        </div>

                    </motion.div>
                )}

                <div className="mt-8">
                    {step !== 'input' && (
                        <button
                            onClick={() => setStep('input')}
                            className="text-gray-400 hover:text-white transition flex items-center gap-2 text-sm"
                        >
                            Reset Simulation
                        </button>
                    )}
                </div>
            </AnimatePresence>
        </div>
    );
};

export default Nexus;
