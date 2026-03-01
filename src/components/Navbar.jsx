import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-sky-500 rounded-lg">
                            <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                            LoanGuard AI
                        </span>
                    </div>

                    <div className="hidden md:block">
                        <div className="flex items-baseline space-x-8">
                            <a href="#" className="text-slate-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Home</a>
                            <a href="#" className="text-slate-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Predict</a>
                            <a href="#" className="text-slate-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">How it Works</a>
                            <button className="bg-white/10 hover:bg-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all">
                                Get Started
                            </button>
                        </div>
                    </div>

                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300">
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden bg-slate-900 border-b border-white/5 px-4 pt-2 pb-4 space-y-1"
                >
                    <a href="#" className="block text-slate-300 hover:text-white px-3 py-2 text-base font-medium">Home</a>
                    <a href="#" className="block text-slate-300 hover:text-white px-3 py-2 text-base font-medium">Predict</a>
                    <a href="#" className="block text-slate-300 hover:text-white px-3 py-2 text-base font-medium">How it Works</a>
                    <button className="w-full mt-2 bg-sky-600 text-white px-5 py-3 rounded-xl font-semibold">
                        Get Started
                    </button>
                </motion.div>
            )}
        </nav>
    );
}
