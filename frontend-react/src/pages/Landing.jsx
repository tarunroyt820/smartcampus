// src/pages/Landing.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Map, User, BookOpen, Calendar, GraduationCap, X, ChevronRight, LogOut, Edit2, Save } from 'lucide-react';

export default function Landing() {
    const navigate = useNavigate();
    const [showProfile, setShowProfile] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    // Default Student Data
    const defaultStudent = {
        name: "Prabhat Kumar",
        regNo: "21BCS005",
        dept: "Computer Science & Engineering",
        year: "4th Year",
        role: "Student",
        email: "prabhat.k@smartcampus.edu"
    };

    // Initialize state from localStorage or default
    const [student, setStudent] = useState(() => {
        const saved = localStorage.getItem('smartcampus_user');
        return saved ? JSON.parse(saved) : defaultStudent;
    });

    // Persist changes to localStorage
    useEffect(() => {
        localStorage.setItem('smartcampus_user', JSON.stringify(student));
    }, [student]);

    const handleSave = () => {
        setIsEditing(false);
        // Persisted via useEffect
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans relative">

            {/* Header */}
            <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                            <Map size={18} />
                        </span>
                        Smart Campus
                    </h1>

                    <button
                        onClick={() => setShowProfile(true)}
                        className="flex items-center gap-3 hover:bg-slate-50 p-2 rounded-full transition-colors border border-transparent hover:border-slate-200"
                    >
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-semibold text-slate-700 leading-tight">{student.name}</p>
                            <p className="text-xs text-slate-500 leading-tight">{student.regNo}</p>
                        </div>
                        <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-md">
                            <User size={20} />
                        </div>
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-10">
                <div className="mb-10">
                    <h2 className="text-3xl font-bold text-slate-900">Dashboard</h2>
                    <p className="text-slate-500 mt-1">Welcome back, get ready for your classes today.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Navigation Card */}
                    <div
                        onClick={() => navigate('/map')}
                        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 transition-all cursor-pointer group"
                    >
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <Map size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">Campus Navigation</h3>
                        <p className="text-slate-500 text-sm mb-4">Find the shortest routes to your classrooms, labs, and amenities.</p>
                        <div className="flex items-center text-blue-600 font-semibold text-sm group-hover:gap-2 transition-all">
                            Open Map <ChevronRight size={16} />
                        </div>
                    </div>

                    {/* Academics Card */}
                    <div
                        onClick={() => navigate('/academics')}
                        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:border-purple-300 hover:-translate-y-1 transition-all cursor-pointer group"
                    >
                        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                            <BookOpen size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">Academics</h3>
                        <p className="text-slate-500 text-sm mb-4">View your class schedule, grades, and attendance records.</p>
                        <div className="flex items-center text-purple-600 font-semibold text-sm group-hover:gap-2 transition-all">
                            View Academics <ChevronRight size={16} />
                        </div>
                    </div>

                    {/* Events Card */}
                    <div
                        onClick={() => navigate('/events')}
                        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:border-orange-300 hover:-translate-y-1 transition-all cursor-pointer group"
                    >
                        <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-4 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                            <Calendar size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">Campus Events</h3>
                        <p className="text-slate-500 text-sm mb-4">Check upcoming seminars, fests, and club activities.</p>
                        <div className="flex items-center text-orange-600 font-semibold text-sm group-hover:gap-2 transition-all">
                            Browse Events <ChevronRight size={16} />
                        </div>
                    </div>
                </div>
            </main>

            {/* Profile Modal */}
            {showProfile && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="bg-blue-600 p-6 text-white relative">
                            <button
                                onClick={() => setShowProfile(false)}
                                className="absolute top-4 right-4 text-blue-200 hover:text-white transition-colors py-1"
                            >
                                <X size={20} />
                            </button>

                            {/* Edit Button */}
                            <button
                                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                                className="absolute top-4 left-4 bg-white/20 hover:bg-white/30 p-2 rounded-full text-white transition-colors"
                                title={isEditing ? "Save Profile" : "Edit Profile"}
                            >
                                {isEditing ? <Save size={18} /> : <Edit2 size={18} />}
                            </button>

                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 bg-white rounded-full p-1 shadow-lg mb-3">
                                    <div className="w-full h-full bg-slate-200 rounded-full flex items-center justify-center text-slate-400">
                                        <User size={40} />
                                    </div>
                                </div>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={student.name}
                                        onChange={(e) => setStudent({ ...student, name: e.target.value })}
                                        className="text-center text-slate-900 font-bold text-lg rounded px-2 py-1 outline-none w-full max-w-[200px]"
                                        autoFocus
                                    />
                                ) : (
                                    <h3 className="text-xl font-bold">{student.name}</h3>
                                )}
                                <p className="text-blue-100 text-sm">{student.role}</p>
                            </div>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 space-y-4">
                            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                                <GraduationCap size={20} className="text-slate-400" />
                                <div className="flex-1">
                                    <p className="text-xs text-slate-500 uppercase font-bold">Department</p>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            value={student.dept}
                                            onChange={(e) => setStudent({ ...student, dept: e.target.value })}
                                            className="text-slate-800 font-medium w-full bg-white border border-slate-300 rounded px-2 py-1 text-sm outline-none focus:border-blue-500"
                                        />
                                    ) : (
                                        <p className="text-slate-800 font-medium">{student.dept}</p>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg opacity-80" title="Year cannot be changed">
                                <Calendar size={20} className="text-slate-400" />
                                <div>
                                    <p className="text-xs text-slate-500 uppercase font-bold">Year (Fixed)</p>
                                    <p className="text-slate-800 font-medium">{student.year}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg opacity-80" title="RegNo cannot be changed">
                                <span className="font-mono text-slate-400 text-lg">#</span>
                                <div>
                                    <p className="text-xs text-slate-500 uppercase font-bold">Reg. Number (Fixed)</p>
                                    <p className="text-slate-800 font-medium">{student.regNo}</p>
                                </div>
                            </div>

                            <button
                                onClick={() => {
                                    setShowProfile(false);
                                    navigate('/login');
                                }}
                                className="w-full mt-4 flex items-center justify-center gap-2 text-red-600 py-3 rounded-xl hover:bg-red-50 transition-colors font-medium border border-transparent hover:border-red-100"
                            >
                                <LogOut size={18} /> Sign Out
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
