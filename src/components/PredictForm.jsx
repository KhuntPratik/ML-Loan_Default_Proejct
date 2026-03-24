import React, { useState } from 'react';
import axios from 'axios';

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
    EmploymentType: 'Salaried', // ✅ FIXED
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
            // ✅ Convert to numbers
            const formattedData = {
                ...formData,
                Age: Number(formData.Age),
                Income: Number(formData.Income),
                LoanAmount: Number(formData.LoanAmount),
                CreditScore: Number(formData.CreditScore),
                MonthsEmployed: Number(formData.MonthsEmployed),
                NumCreditLines: Number(formData.NumCreditLines),
                InterestRate: Number(formData.InterestRate),
                LoanTerm: Number(formData.LoanTerm),
                DTIRatio: Number(formData.DTIRatio),
            };

            const response = await axios.post(API_URL, formattedData);

            console.log("API Response:", response.data);

            setResult(response.data);

        } catch (err) {
            setError(err.response?.data?.error || 'Server Error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="glass-card max-w-3xl mx-auto p-6 sm:p-8 md:p-10">
            <div className="mb-6">
                <h2 className="text-3xl md:text-4xl font-black text-white">Loan Prediction</h2>
                <p className="text-slate-400 mt-2">Fill in the details and submit to receive a trusted risk assessment in seconds.</p>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                {Object.keys(initialState).map((key) => {
                    const isSelect = [
                        'Education',
                        'EmploymentType',
                        'MaritalStatus',
                        'HasMortgage',
                        'HasDependents',
                        'LoanPurpose',
                        'HasCoSigner',
                    ].includes(key);

                    const label = key.replace(/([A-Z])/g, ' $1').trim();

                    const isInterestRate = key === 'InterestRate';

                    return (
                        <div key={key} className="space-y-2">
                            <label htmlFor={key} className="label-text">{label}</label>

                            {isSelect ? (
                                <select
                                    id={key}
                                    name={key}
                                    value={formData[key]}
                                    onChange={handleChange}
                                    className="input-field"
                                >
                                    {key === 'Education' && ['Graduate', 'Not Graduate'].map((v) => <option key={v} value={v}>{v}</option>)}
                                    {key === 'EmploymentType' && ['Salaried', 'Self-Employed'].map((v) => <option key={v} value={v}>{v}</option>)}
                                    {key === 'MaritalStatus' && ['Single', 'Married'].map((v) => <option key={v} value={v}>{v}</option>)}
                                    {key === 'HasMortgage' && ['Yes', 'No'].map((v) => <option key={v} value={v}>{v}</option>)}
                                    {key === 'HasDependents' && ['Yes', 'No'].map((v) => <option key={v} value={v}>{v}</option>)}
                                    {key === 'LoanPurpose' && ['Personal', 'Home', 'Auto', 'Business'].map((v) => <option key={v} value={v}>{v}</option>)}
                                    {key === 'HasCoSigner' && ['Yes', 'No'].map((v) => <option key={v} value={v}>{v}</option>)}
                                </select>
                            ) : (
                                <input
                                    id={key}
                                    type="number"
                                    name={key}
                                    value={formData[key]}
                                    onChange={handleChange}
                                    className="input-field"
                                />
                            )}
                        </div>
                    );
                })}

                <div className="sm:col-span-2 flex flex-wrap gap-3 mt-2">
                    <button type="submit" disabled={loading} className="btn-primary flex-1 min-w-[140px]">
                        {loading ? 'Predicting...' : 'Predict'}
                    </button>
                    <button type="button" onClick={handleReset} className="btn-primary bg-slate-700 hover:bg-slate-600 active:scale-[0.99]">
                        Reset
                    </button>
                </div>
            </form>

            {result && (
                <aside className={`mt-6 p-6 rounded-3xl border ${result.prediction === 1 ? 'bg-rose-500/10 border-rose-400/30 text-rose-100' : 'bg-emerald-500/10 border-emerald-400/30 text-emerald-100'}`}>
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <h3 className="text-2xl font-extrabold tracking-tight">
                                {result.loan_status || (result.prediction === 1 ? 'Loan Rejected ❌' : 'Loan Approved ✅')}
                            </h3>
                            <p className="text-sm text-slate-300 mt-1">Model output for the user-defined risk profile.</p>
                        </div>
                        <span className="text-4xl">{result.prediction === 1 ? '🔺' : '✅'}</span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-2xl bg-slate-900/20 p-4">
                            <p className="text-xs uppercase tracking-widest text-slate-300">Default Probability</p>
                            <p className="text-2xl font-bold text-white">
                                {result.default_probability_percent != null
                                    ? `${Number(result.default_probability_percent).toFixed(2)}%`
                                    : result.default_probability != null
                                        ? `${Number(result.default_probability).toFixed(2)}%`
                                        : 'N/A'}
                            </p>
                        </div>
                        <div className="rounded-2xl bg-slate-900/20 p-4">
                            <p className="text-xs uppercase tracking-widest text-slate-300">API Status</p>
                            <p className="text-lg font-semibold text-white">{result.status || 'Completed'}</p>
                        </div>
                    </div>
                </aside>
            )}

            {error && (
                <div className="alert-error mt-6">
                    <span>{error}</span>
                </div>
            )}
        </section>
    );
}