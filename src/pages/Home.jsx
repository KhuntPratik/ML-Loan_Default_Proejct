import React from 'react';
import PredictForm from '../components/PredictForm';
import { ShieldCheck, TrendingUp, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="mesh-gradient min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-6 selection:bg-sky-500/30 selection:text-white">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-96 h-96 bg-sky-500/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-purple-500/20 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-6xl w-full">
        <div className="text-center mb-16 relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-500/10 border border-sky-500/20 rounded-full text-sky-400 text-xs font-bold uppercase tracking-widest mb-6 animate-bounce">
            <Zap size={14} className="fill-sky-400" />
            Next-Gen Risk Assessment
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">
            Loan Default <br /> Prediction System
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Utilizing advanced machine learning to provide instant, data-driven loan risk assessments with unmatched accuracy.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-10">
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <ShieldCheck size={18} className="text-emerald-500" />
              Secure Processing
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <TrendingUp size={18} className="text-sky-500" />
              Real-time Analysis
            </div>
          </div>
        </div>

        <PredictForm />

        <div className="mt-16 text-center space-y-4">
          <p className="text-slate-600 text-sm font-medium">
            &copy; {new Date().getFullYear()} Loan Risk Analysis Portals. Engineered for precision.
          </p>
          <div className="flex justify-center gap-8 text-slate-700 text-xs uppercase tracking-widest font-bold">
            <span className="hover:text-slate-500 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-slate-500 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-slate-500 cursor-pointer transition-colors">API Documentation</span>
          </div>
        </div>
      </div>
    </div>
  );
}
