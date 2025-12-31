// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout, Lock, User, ArrowRight, Key } from 'lucide-react';
import collegeBg from '../assets/college_bg.jpg';

export default function Login() {
    const [regno, setRegno] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // Basic validation for password (mock)
            if (password.length < 1) {
                setError("Please enter your password");
                return;
            }

            const response = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ regno, password }),
            });
            const data = await response.json();
            if (data.success) {
                navigate('/landing');
            } else {
                setError(data.message);
            }
        } catch (err) {
            console.error(err);
            setError('Server error. Is backend running?');
        }
    };

    return (
        <div className="flex h-screen w-full bg-slate-50 font-sans">
            {/* Left Side: Brand / Visuals */}
            <div className="hidden lg:flex w-1/2 bg-blue-900 text-white flex-col justify-center items-center relative overflow-hidden">
                {/* Background Image - No Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={collegeBg}
                        alt="College Campus"
                        className="w-full h-full object-cover"
                    />
                    {/* Dark gradient at bottom only for text readability if needed, or keeping it clean as requested */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>

                <div className="z-10 text-center px-12 relative">
                    <div className="bg-white/10 p-4 rounded-2xl inline-block mb-6 backdrop-blur-md border border-white/20 shadow-xl">
                        <Layout size={64} className="text-white drop-shadow-md" />
                    </div>
                    <h1 className="text-6xl font-extrabold mb-6 tracking-tight drop-shadow-lg">Smart Campus</h1>
                    <p className="text-blue-50 text-xl max-w-lg mx-auto leading-relaxed drop-shadow-md font-light">
                        Next-Gen Navigation for Students & Faculty. Find your way effortlessly.
                    </p>
                </div>
            </div>

            {/* Right Side: Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50">
                <div className="max-w-md w-full bg-white p-10 rounded-2xl shadow-2xl border border-slate-200">
                    <div className="text-center lg:text-left mb-10">
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-2">Welcome</h2>
                        <p className="text-slate-500 text-lg">Sign in to your student dashboard.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        {/* User ID */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 uppercase tracking-wide">
                                <User size={16} className="text-blue-600" /> Student ID
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Enter your ID"
                                    value={regno}
                                    onChange={(e) => setRegno(e.target.value)}
                                    className="w-full pl-4 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all shadow-sm text-slate-900 placeholder:text-slate-400 font-medium"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 uppercase tracking-wide">
                                <Key size={16} className="text-blue-600" /> Password
                            </label>
                            <div className="relative">
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-4 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all shadow-sm text-slate-900 placeholder:text-slate-400 font-medium"
                                    required
                                />
                            </div>
                        </div>

                        {/* Signup Option Placeholder */}
                        <div className="text-right">
                            <a href="#" className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">Forgot Password?</a>
                        </div>

                        {error && (
                            <div className="p-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 shadow-sm">
                                <Lock size={18} /> <span className="font-medium">{error}</span>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 hover:shadow-blue-900/30 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 text-lg"
                        >
                            Sign In <ArrowRight size={20} />
                        </button>

                        <div className="text-center mt-6 text-sm text-slate-500">
                            Don't have an account? <span className="text-blue-700 font-bold cursor-pointer hover:underline">Sign up</span>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}
