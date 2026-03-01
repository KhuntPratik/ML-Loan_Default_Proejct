import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calculator,
    ChevronRight,
    Loader2,
    CheckCircle2,
    XCircle,
    AlertCircle,
    TrendingUp,
    DollarSign,
    User,
    Briefcase,
    CreditCard,
    Percent,
    Calendar,
    GraduationCap,
    Home as HomeIcon,
    Users,
    Activity,
    Wallet,
    RotateCcw,
    ShieldAlert
} from 'lucide-react';

const API_URL = `${import.meta.env.VITE_API_URL}/predict`;

const initialState = {
    Age: '',
    Income: '',
    LoanAmount: '',
    CreditScore: '',
    MonthsEmployed: '',
    NumCreditLines: '',
    InterestRate: '',
    LoanTerm: '',
    DTIRatio: '',
    Education: 'Graduate',
    EmploymentType: 'Full-time',
    MaritalStatus: 'Single',
    HasMortgage: 'No',
    HasDependents: 'No',
    LoanPurpose: 'Personal',
    HasCoSigner: 'No',
};

export default function PredictForm() {
    const [formData, setFormData] = useState(initialState);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleReset = () => {
        setFormData(initialState);
        setResult(null);
        setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await axios.post(API_URL, formData);
            // Handling the new backend response format
            setResult(response.data);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to connect to the prediction server. Please ensure the backend is running at ' + API_URL);
            console.error('API Error:', err);
        } finally {
            setLoading(false);
        }
    };

    const getRiskLevel = (prob) => {
        // Handle both 0-1 and 0-100 scales
        const p = prob > 1 ? prob : prob * 100;
        if (p <= 30) return { label: 'Low Risk', color: 'text-emerald-500', bg: 'bg-emerald-500', border: 'border-emerald-500/20', scale: p };
        if (p <= 60) return { label: 'Medium Risk', color: 'text-amber-500', bg: 'bg-amber-500', border: 'border-amber-500/20', scale: p };
        return { label: 'High Risk', color: 'text-rose-500', bg: 'bg-rose-500', border: 'border-rose-500/20', scale: Math.min(p, 100) };
    };

    const renderInput = (name, label, icon, type = 'number', placeholder = '') => (
        <div className="space-y-2 group">
            <label htmlFor={name} className="label-text group-focus-within:text-sky-400 transition-colors">
                {label}
            </label>
            <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-sky-500 transition-colors z-20">
                    {React.createElement(icon, { size: 18 })}
                </div>
                <input
                    required
                    id={name}
                    name={name}
                    type={type}
                    step="any"
                    placeholder={placeholder}
                    value={formData[name]}
                    onChange={handleChange}
                    className="input-field pl-12 pr-4 shadow-sm"
                />
            </div>
        </div>
    );

    const renderSelect = (name, label, icon, options) => (
        <div className="space-y-2 group">
            <label htmlFor={name} className="label-text group-focus-within:text-sky-400 transition-colors">
                {label}
            </label>
            <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-sky-500 transition-colors z-20 pointer-events-none">
                    {React.createElement(icon, { size: 18 })}
                </div>
                <select
                    id={name}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    className="input-field pl-12 pr-10 appearance-none shadow-sm cursor-pointer"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23475569' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 1rem center',
                        backgroundSize: '1rem'
                    }}
                >
                    {options.map(opt => (
                        <option key={opt} value={opt} className="bg-slate-900 text-white">{opt}</option>
                    ))}
                </select>
            </div>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 md:p-10 relative overflow-hidden"
        >
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-sky-500/10 blur-3xl rounded-full" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/10 blur-3xl rounded-full" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-gradient-to-br from-sky-500 to-sky-600 rounded-2xl shadow-lg shadow-sky-500/20">
                        <Calculator className="w-7 h-7 text-white" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-white tracking-tight">Loan Risk Assessment</h2>
                        <p className="text-slate-400 text-sm mt-1">Smart evaluation engine with real-time risk analysis.</p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 hover:bg-slate-800 text-slate-300 rounded-xl transition-all border border-slate-700/50 text-sm font-semibold"
                >
                    <RotateCcw size={16} />
                    Reset Form
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-12 relative z-10">
                {/* Personal Information Group */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2 text-sky-400 border-b border-white/5 pb-2">
                        <User size={18} />
                        <h3 className="text-lg font-bold">Personal Profile</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {renderInput('Age', 'Age', User, 'number', 'e.g. 25')}
                        {renderSelect('Education', 'Education', GraduationCap, ['High School', 'Graduate', 'Post Graduate'])}
                        {renderSelect('MaritalStatus', 'Marital Status', Users, ['Single', 'Married', 'Divorced'])}
                        {renderSelect('EmploymentType', 'Employment Type', Briefcase, ['Full-time', 'Part-time', 'Self-employed', 'Unemployed'])}
                        {renderInput('MonthsEmployed', 'Months Employed', Activity, 'number', 'e.g. 24')}
                        {renderSelect('HasDependents', 'Has Dependents', Users, ['Yes', 'No'])}
                    </div>
                </div>

                {/* Financial Assessment Group */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2 text-purple-400 border-b border-white/5 pb-2">
                        <Wallet size={18} />
                        <h3 className="text-lg font-bold">Financial Standing</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {renderInput('Income', 'Annual Income', DollarSign, 'number', 'e.g. 50000')}
                        {renderInput('CreditScore', 'Credit Score', TrendingUp, 'number', '300-850')}
                        {renderInput('NumCreditLines', 'Number of Credit Lines', CreditCard, 'number', 'e.g. 3')}
                        {renderInput('DTIRatio', 'DTI Ratio', Activity, 'number', 'e.g. 0.35')}
                        {renderSelect('HasMortgage', 'Has Mortgage', HomeIcon, ['Yes', 'No'])}
                    </div>
                </div>

                {/* Loan Details Group */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2 text-emerald-400 border-b border-white/5 pb-2">
                        <DollarSign size={18} />
                        <h3 className="text-lg font-bold">Loan Parameters</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {renderInput('LoanAmount', 'Loan Amount', Wallet, 'number', 'e.g. 15000')}
                        {renderSelect('LoanPurpose', 'Loan Purpose', Briefcase, ['Home', 'Auto', 'Personal', 'Business'])}
                        {renderInput('LoanTerm', 'Loan Term (Months)', Calendar, 'number', 'e.g. 36')}
                        {renderInput('InterestRate', 'Interest Rate (%)', Percent, 'number', 'e.g. 5.5')}
                        {renderSelect('HasCoSigner', 'Has Co-Signer', Users, ['Yes', 'No'])}
                    </div>
                </div>

                <div className="pt-6">
                    <button
                        disabled={loading}
                        className="btn-primary w-full group flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed text-lg"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-6 h-6 animate-spin" />
                                Processing Analysis...
                            </>
                        ) : (
                            <>
                                Run Risk Prediction
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </div>
            </form>

            <AnimatePresence mode="wait">
                {(result || error) && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 30 }}
                        className="mt-12"
                    >
                        {result && (
                            <div className="space-y-6">
                                {/* Enhanced Result Card */}
                                <div className={`p-8 rounded-[2rem] border-2 flex flex-col items-center text-center gap-4 ${result.prediction === 0 ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-rose-500/5 border-rose-500/20'}`}>
                                    <div className={`p-5 rounded-full ${result.prediction === 0 ? 'bg-emerald-500/20 text-emerald-500' : 'bg-rose-500/20 text-rose-500'}`}>
                                        {result.prediction === 0 ? <CheckCircle2 size={48} /> : <XCircle size={48} />}
                                    </div>

                                    <div>
                                        <h3 className={`text-3xl font-black mb-2 uppercase tracking-tighter ${result.prediction === 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                            {result.prediction === 0 ? 'Loan Approved ✅' : 'High Loan Risk ❌'}
                                        </h3>
                                        <p className="text-slate-400 font-medium">
                                            {result.prediction === 0 ? 'Score analysis complete.' : 'Applicant shows elevated default probability.'}
                                        </p>
                                    </div>

                                    {/* Risk Meter Section */}
                                    <div className="w-full max-w-md mt-6 p-6 bg-slate-900/40 rounded-3xl border border-white/5">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Default Risk</span>
                                            <span className={`text-2xl font-black ${getRiskLevel(result.default_probability).color}`}>
                                                {getRiskLevel(result.default_probability).scale.toFixed(2)}%
                                            </span>
                                        </div>

                                        {/* Progress Bar */}
                                        <div className="h-4 w-full bg-slate-800 rounded-full overflow-hidden mb-2">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${getRiskLevel(result.default_probability).scale}%` }}
                                                transition={{ duration: 1, ease: "easeOut" }}
                                                className={`h-full rounded-full ${getRiskLevel(result.default_probability).bg}`}
                                            />
                                        </div>

                                        <div className="flex justify-between text-[10px] font-black uppercase text-slate-600 tracking-tighter">
                                            <span>Low</span>
                                            <span>Moderate</span>
                                            <span>Critical</span>
                                        </div>

                                        <div className={`mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${getRiskLevel(result.default_probability).color} ${getRiskLevel(result.default_probability).bg}/10 border ${getRiskLevel(result.default_probability).border}`}>
                                            <TrendingUp size={12} />
                                            {getRiskLevel(result.default_probability).label}
                                        </div>
                                    </div>

                                    {/* Manual Review Warning */}
                                    {getRiskLevel(result.default_probability).scale > 70 && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="mt-2 flex items-center gap-2 text-rose-400 bg-rose-500/10 px-6 py-3 rounded-2xl border border-rose-500/20 font-bold animate-pulse"
                                        >
                                            <ShieldAlert size={20} />
                                            Recommendation: Manual review required.
                                        </motion.div>
                                    )}
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="alert-error">
                                <div className="p-4 rounded-2xl bg-rose-500/20 text-rose-500">
                                    <AlertCircle size={32} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1 text-rose-400">System Interruption</h3>
                                    <p className="text-base opacity-80">{error}</p>
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
