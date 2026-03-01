import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, BarChart3, Clock } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/20 blur-[128px] rounded-full" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/20 blur-[128px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wide text-sky-400 uppercase bg-sky-400/10 rounded-full border border-sky-400/20">
                        AI-Powered Risk Assessment
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight">
                        Smart Loan Default <br />
                        <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                            Prediction Engine
                        </span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
                        Harness the power of machine learning to accurately assess loan default risks in real-time.
                        Empower your financial decisions with data-driven insights.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="btn-primary w-full sm:w-auto">
                            Start Prediction
                        </button>
                        <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 transition-all w-full sm:w-auto">
                            View Documentation
                        </button>
                    </div>
                </motion.div>

                {/* Features Row */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24"
                >
                    {[
                        { icon: ShieldCheck, title: "98.5% Accuracy", desc: "Trained on millions of historical loan records." },
                        { icon: BarChart3, title: "Deep Insights", desc: "Detailed breakdown of risk factors and probabilities." },
                        { icon: Clock, title: "Instant Results", desc: "Get comprehensive risk reports in under 2 seconds." }
                    ].map((feature, i) => (
                        <div key={i} className="glass-card p-8 text-left hover:border-white/20 transition-all group">
                            <div className="p-3 bg-white/5 rounded-xl w-fit mb-6 group-hover:bg-sky-500/20 transition-colors">
                                <feature.icon className="w-6 h-6 text-sky-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
