import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, ScanLine, Search, CheckCircle, AlertTriangle } from 'lucide-react';
import TiltCard from '../components/ui/TiltCard';

const NeuroScan = () => {
    const [dragActive, setDragActive] = useState(false);
    const [file, setFile] = useState(null);
    const [scanning, setScanning] = useState(false);
    const [progress, setProgress] = useState(0);
    const [result, setResult] = useState(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const startScan = () => {
        setScanning(true);
        setProgress(0);
        setResult(null);

        // Simulate scanning
        let p = 0;
        const interval = setInterval(() => {
            p += 2;
            setProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setScanning(false);
                setResult({
                    type: 'Research Paper',
                    confidence: '99.8%',
                    keywords: ['Quantum Entanglement', 'Non-locality', 'Bell Theorem'],
                    summary: 'Analysis of PDF indicates high-level academic content related to quantum mechanics. Suitable for Nexus AI ingestion.'
                });
            }
        }, 50);
    };

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-headings font-bold dark:text-white flex items-center gap-3">
                        <ScanLine className="w-8 h-8 text-emerald-400" />
                        Neuro-Scan
                    </h1>
                    <p className="text-gray-500">Optical Character Recognition & Neural Analysis</p>
                </div>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Upload Zone */}
                <TiltCard className="h-full">
                    <div
                        className={`h-full border-2 border-dashed rounded-3xl transition-all flex flex-col items-center justify-center p-8 relative overflow-hidden group
                 ${dragActive ? 'border-neon-cyan bg-neon-cyan/5' : 'border-gray-300 dark:border-gray-700 bg-white dark:bg-white/5'}
                 ${file ? 'border-emerald-500 bg-emerald-500/5' : ''}
               `}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <input type="file" className="hidden" id="file-upload" onChange={handleFileChange} accept=".pdf,.doc,.docx,.txt" />

                        <AnimatePresence mode="wait">
                            {!file ? (
                                <motion.label
                                    htmlFor="file-upload"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="cursor-pointer flex flex-col items-center text-center"
                                >
                                    <div className="w-20 h-20 bg-gray-100 dark:bg-black/30 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <Upload className="w-8 h-8 text-gray-400 dark:text-gray-500" />
                                    </div>
                                    <p className="text-lg font-bold dark:text-gray-200">Drag & Drop Document</p>
                                    <p className="text-sm text-gray-500">or click to browse</p>
                                </motion.label>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="text-center w-full"
                                >
                                    <div className="w-24 h-24 bg-red-500/10 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-6 relative">
                                        <FileText className="w-12 h-12" />
                                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold">PDF</div>
                                    </div>
                                    <h3 className="text-xl font-bold dark:text-white truncate max-w-xs mx-auto">{file.name}</h3>
                                    <p className="text-sm text-gray-500 mb-8">{(file.size / 1024 / 1024).toFixed(2)} MB</p>

                                    {!scanning && !result && (
                                        <button
                                            onClick={startScan}
                                            className="px-8 py-3 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition shadow-lg shadow-emerald-500/25 flex items-center gap-2 mx-auto"
                                        >
                                            <ScanLine className="w-5 h-5" />
                                            Initiate Scan
                                        </button>
                                    )}

                                    {scanning && (
                                        <div className="w-full max-w-xs mx-auto">
                                            <div className="flex justify-between text-xs font-bold text-emerald-500 mb-2">
                                                <span>SCANNING...</span>
                                                <span>{progress}%</span>
                                            </div>
                                            <div className="h-2 bg-gray-200 dark:bg-black/40 rounded-full overflow-hidden">
                                                <motion.div
                                                    className="h-full bg-emerald-500"
                                                    animate={{ width: `${progress}%` }}
                                                />
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Scanning Animation Overlay */}
                        {scanning && (
                            <motion.div
                                className="absolute top-0 left-0 w-full h-1 bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.8)] z-10"
                                animate={{ top: ['0%', '100%'] }}
                                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                            />
                        )}
                    </div>
                </TiltCard>

                {/* Analysis View */}
                <TiltCard className="h-full">
                    <div className="h-full bg-black/90 rounded-3xl border border-white/10 p-8 font-mono relative overflow-hidden flex flex-col">
                        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>
                        <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold mb-4 tracking-widest border-b border-white/10 pb-4">
                            <Search className="w-4 h-4" />
                            ANALYSIS_MATRIX_V1
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-4 text-sm">
                            {!result && !scanning && (
                                <div className="text-gray-600 text-center mt-20 flex flex-col items-center">
                                    <AlertTriangle className="w-10 h-10 mb-4 opacity-50" />
                                    <p>NO DATA FEED DETECTED</p>
                                    <p className="text-xs mt-2">Awaiting document upload...</p>
                                </div>
                            )}

                            {scanning && (
                                <div className="space-y-1 text-emerald-500/70">
                                    {Array.from({ length: 8 }).map((_, i) => (
                                        <p key={i} className="animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
                                            {`accessing_sector_${Math.floor(Math.random() * 9000) + 1000}... OK`}
                                        </p>
                                    ))}
                                </div>
                            )}

                            {result && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="space-y-6"
                                >
                                    <div>
                                        <p className="text-gray-500 text-xs">DOCUMENT_TYPE</p>
                                        <p className="text-white font-bold text-lg">{result.type}</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-500 text-xs">CONFIDENCE_SCORE</p>
                                        <p className="text-neon-cyan font-bold">{result.confidence}</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-500 text-xs mb-2">DETECTED_KEYWORDS</p>
                                        <div className="flex flex-wrap gap-2">
                                            {result.keywords.map(k => (
                                                <span key={k} className="px-2 py-1 bg-white/10 text-white rounded text-xs border border-white/10">{k}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                                        <p className="text-emerald-400 text-xs mb-2 font-bold flex items-center gap-2">
                                            <CheckCircle className="w-3 h-3" />
                                            EXECUTIVE SUMMARY
                                        </p>
                                        <p className="text-gray-300 leading-relaxed">{result.summary}</p>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </TiltCard>
            </div>
        </div>
    );
};
export default NeuroScan;
