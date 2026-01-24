import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck, Mail, Lock, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Login = () => {
    const { loginWithGoogle, enterSimulationMode, login, signup } = useAuth();
    const navigate = useNavigate();
    const [mode, setMode] = useState('login'); // login | signup | options
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGoogleLogin = async () => {
        try {
            await loginWithGoogle();
            // If auth successful (or handled in context), redirect
            if (localStorage.getItem('astra_mock_mode') || document.cookie.includes('auth')) {
                navigate('/');
            }
        } catch (e) {
            setError("Google Auth failed. Try simulation mode.");
        }
    };

    const handleEmailAuth = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (mode === 'signup') {
                await signup(email, password);
            } else {
                await login(email, password);
            }
            navigate('/');
        } catch (err) {
            setError(err.message || "Authentication failed");
            setLoading(false);
        }
    };

    const handleSimulation = () => {
        enterSimulationMode();
        navigate('/');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-obsidian relative overflow-hidden font-body">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[128px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-[128px] animate-pulse delay-1000"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 w-full max-w-md p-8 bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-tr from-neon-cyan to-neon-purple rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(0,243,255,0.4)]">
                        <span className="text-white font-bold text-3xl">A</span>
                    </div>
                    <h1 className="text-4xl font-headings font-bold text-white mb-2">ASTRA</h1>
                    <p className="text-gray-400">Advanced STEM Training & Reconnaissance Agent</p>
                </div>

                <div className="space-y-4">
                    {/* Form Section */}
                    <AnimatePresence mode="wait">
                        {mode === 'options' ? (
                            <motion.div
                                key="options"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="space-y-4"
                            >
                                <button
                                    onClick={handleGoogleLogin}
                                    className="w-full py-4 px-6 bg-white text-gray-900 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-gray-100 transition-all transform hover:scale-[1.02]"
                                >
                                    <ShieldCheck className="w-5 h-5 text-neon-purple" />
                                    Continue with Google
                                </button>
                                <button
                                    onClick={() => setMode('login')}
                                    className="w-full py-4 px-6 bg-white/10 text-white rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-white/20 transition-all"
                                >
                                    <Mail className="w-5 h-5" />
                                    Continue with Email
                                </button>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="form"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                onSubmit={handleEmailAuth}
                                className="space-y-4"
                            >
                                {error && <div className="p-3 bg-red-500/20 text-red-400 text-sm rounded-lg text-center">{error}</div>}

                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                    <input
                                        type="email"
                                        required
                                        placeholder="Email Address"
                                        className="w-full pl-12 pr-4 py-4 bg-black/20 border border-white/10 rounded-xl text-white outline-none focus:border-neon-cyan transition-colors"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                    />
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                    <input
                                        type="password"
                                        required
                                        placeholder="Password"
                                        className="w-full pl-12 pr-4 py-4 bg-black/20 border border-white/10 rounded-xl text-white outline-none focus:border-neon-cyan transition-colors"
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-4 px-6 bg-gradient-to-r from-neon-purple to-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50"
                                >
                                    {loading ? 'Processing...' : (mode === 'login' ? 'Sign In' : 'Create Account')}
                                    <ArrowRight className="w-5 h-5" />
                                </button>

                                <div className="flex justify-center gap-4 text-sm text-gray-400">
                                    <button type="button" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="hover:text-white underline">
                                        {mode === 'login' ? 'Create an account' : 'Already have an account?'}
                                    </button>
                                    <span>|</span>
                                    <button type="button" onClick={() => setMode('options')} className="hover:text-white">
                                        Back
                                    </button>
                                </div>
                            </motion.form>
                        )}
                    </AnimatePresence>

                    <div className="relative py-4">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
                        <div className="relative flex justify-center text-sm"><span className="px-2 bg-[#0a0a0c] text-gray-500">SYSTEM OVERRIDE</span></div>
                    </div>

                    <button
                        onClick={handleSimulation}
                        className="w-full py-4 px-6 bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 border border-neon-cyan/50 text-neon-cyan rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-neon-cyan/20 transition-all shadow-[0_0_15px_rgba(0,243,255,0.1)] group"
                    >
                        <Zap className="w-5 h-5 group-hover:animate-pulse" />
                        Instant Simulation Access
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div className="mt-8 text-center text-xs text-gray-600">
                    SECURE CONNECTION ESTABLISHED • V.1.0.5
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
