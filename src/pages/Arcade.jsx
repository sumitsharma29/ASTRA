import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Timer, Award, Check, X, Play } from 'lucide-react';
import confetti from 'canvas-confetti';

const questions = [
    {
        id: 1,
        question: "What is the speed of light in a vacuum?",
        options: ["300,000 km/s", "150,000 km/s", "1,000,000 km/s", "Sound speed"],
        answer: 0
    },
    {
        id: 2,
        question: "Which AI model architecture transformed NLP in 2017?",
        options: ["CNN", "Transformer", "RNN", "LSTM"],
        answer: 1
    },
    {
        id: 3,
        question: "Who is known as the father of Computer Science?",
        options: ["Alan Turing", "Charles Babbage", "Ada Lovelace", "John von Neumann"],
        answer: 0
    },
    {
        id: 4,
        question: "What does DNA stand for?",
        options: ["Deoxyribonucleic Acid", "Dynamic Network Access", "Digital Neural Algorithm", "None"],
        answer: 0
    }
];

const Arcade = () => {
    const [gameState, setGameState] = useState('menu'); // menu, playing, finished
    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [timeLeft, setTimeLeft] = useState(15);
    const [feedback, setFeedback] = useState(null); // 'correct', 'wrong'

    useEffect(() => {
        let timer;
        if (gameState === 'playing' && timeLeft > 0 && !feedback) {
            timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        } else if (timeLeft === 0 && !feedback) {
            handleAnswer(-1); // Time out
        }
        return () => clearInterval(timer);
    }, [gameState, timeLeft, feedback]);

    const startGame = () => {
        setGameState('playing');
        setCurrentQ(0);
        setScore(0);
        setStreak(0);
        setTimeLeft(15);
        setFeedback(null);
    };

    const handleAnswer = (index) => {
        if (feedback) return;

        if (index === questions[currentQ].answer) {
            setFeedback('correct');
            const multiplier = 1 + (streak * 0.1);
            setScore(prev => prev + Math.round(100 * multiplier));
            setStreak(prev => prev + 1);
            if (streak > 2) triggerConfetti(0.3); // Mini confetti
        } else {
            setFeedback('wrong');
            setStreak(0);
        }

        setTimeout(() => {
            if (currentQ < questions.length - 1) {
                setCurrentQ(prev => prev + 1);
                setTimeLeft(15);
                setFeedback(null);
            } else {
                finishGame();
            }
        }, 1500);
    };

    const finishGame = () => {
        setGameState('finished');
        triggerConfetti(1.0);
    };

    const triggerConfetti = (intensity) => {
        confetti({
            particleCount: 100 * intensity,
            spread: 70,
            origin: { y: 0.6 }
        });
    };

    return (
        <div className="max-w-4xl mx-auto min-h-[500px] flex items-center justify-center">
            <AnimatePresence mode="wait">
                {gameState === 'menu' && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="text-center w-full max-w-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-12 rounded-3xl backdrop-blur-xl shadow-2xl"
                    >
                        <div className="w-20 h-20 bg-pink-500/20 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Gamepad2 className="w-10 h-10" />
                        </div>
                        <h1 className="text-4xl font-headings font-bold dark:text-white mb-2">STEM Arcade</h1>
                        <p className="text-gray-500 dark:text-gray-400 mb-8">Test your knowledge with rapid-fire trivia. Multipliers active for streaks.</p>
                        <button
                            onClick={startGame}
                            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-full text-lg hover:scale-105 transition shadow-lg shadow-pink-500/25 flex items-center gap-3 mx-auto"
                        >
                            <Play className="w-6 h-6 fill-current" />
                            Start Challenge
                        </button>
                    </motion.div>
                )}

                {gameState === 'playing' && (
                    <motion.div
                        key={currentQ}
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -50, opacity: 0 }}
                        className="w-full max-w-2xl"
                    >
                        {/* HUD */}
                        <div className="flex justify-between items-center mb-8 bg-black/20 p-4 rounded-2xl backdrop-blur">
                            <div className="flex items-center gap-2 text-yellow-400 font-bold text-xl">
                                <Award className="w-6 h-6" />
                                {score}
                            </div>
                            <div className={`flex items-center gap-2 font-bold text-xl ${timeLeft < 5 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                                <Timer className="w-6 h-6" />
                                {timeLeft}s
                            </div>
                            <div className="flex items-center gap-1">
                                {[...Array(3)].map((_, i) => (
                                    <div key={i} className={`w-2 h-2 rounded-full ${i < streak ? 'bg-green-500' : 'bg-gray-700'}`}></div>
                                ))}
                                <span className="text-xs text-gray-400 ml-2">STREAK</span>
                            </div>
                        </div>

                        {/* Question Card */}
                        <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-8 rounded-3xl shadow-xl relative overflow-hidden">
                            {feedback && (
                                <div className={`absolute inset-0 z-10 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity`}>
                                    {feedback === 'correct' ? (
                                        <div className="text-green-400 flex flex-col items-center animate-bounce">
                                            <Check className="w-20 h-20" />
                                            <span className="text-2xl font-bold">Correct!</span>
                                        </div>
                                    ) : (
                                        <div className="text-red-500 flex flex-col items-center">
                                            <X className="w-20 h-20" />
                                            <span className="text-2xl font-bold">Wrong</span>
                                        </div>
                                    )}
                                </div>
                            )}

                            <h2 className="text-2xl font-bold dark:text-white mb-8">{questions[currentQ].question}</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {questions[currentQ].options.map((opt, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleAnswer(i)}
                                        disabled={feedback !== null}
                                        className="p-6 text-left rounded-xl bg-gray-50 dark:bg-white/5 border border-transparent hover:border-neon-purple hover:bg-neon-purple/10 transition-all font-medium dark:text-gray-200"
                                    >
                                        <span className="inline-block w-6 h-6 bg-gray-200 dark:bg-gray-700 rounded-full text-center text-sm leading-6 mr-3 text-gray-500 dark:text-gray-300">{['A', 'B', 'C', 'D'][i]}</span>
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="text-center mt-6 text-gray-500">
                            Question {currentQ + 1} of {questions.length}
                        </div>
                    </motion.div>
                )}

                {gameState === 'finished' && (
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-12 rounded-3xl shadow-2xl max-w-lg w-full"
                    >
                        <h2 className="text-3xl font-bold dark:text-white mb-4">Mission Complete!</h2>
                        <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2">
                            {score}
                        </div>
                        <p className="text-gray-400 mb-8 uppercase tracking-widest text-sm">Final Score</p>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-black/20 p-4 rounded-xl">
                                <p className="text-xs text-gray-400">Accuracy</p>
                                <p className="text-xl font-bold text-white">85%</p>
                            </div>
                            <div className="bg-black/20 p-4 rounded-xl">
                                <p className="text-xs text-gray-400">XP Earned</p>
                                <p className="text-xl font-bold text-neon-cyan">+{Math.round(score / 10)}</p>
                            </div>
                        </div>

                        <div className="flex gap-4 justify-center">
                            <button onClick={startGame} className="px-6 py-3 bg-white dark:bg-white/10 hover:bg-white/20 rounded-xl font-bold dark:text-white transition">
                                Replay
                            </button>
                            <button onClick={() => setGameState('menu')} className="px-6 py-3 bg-neon-purple text-white rounded-xl font-bold hover:bg-opacity-80 transition">
                                Menu
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
export default Arcade;
