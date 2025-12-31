// src/pages/Academics.jsx
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, Calendar, CheckCircle, AlertCircle } from 'lucide-react';

export default function Academics() {
    const navigate = useNavigate();

    // Mock Timetable Data
    const timetable = [
        { time: "09:00 AM", mon: "Data Structures", tue: "Algorithms", wed: "DBMS", thu: "OS", fri: "Math IV" },
        { time: "10:00 AM", mon: "Algorithms", tue: "Data Structures", wed: "OS", thu: "DBMS", fri: "Soft Skills" },
        { time: "11:00 AM", mon: "Break", tue: "Break", wed: "Break", thu: "Break", fri: "Break" },
        { time: "11:30 AM", mon: "Math IV", tue: "Soft Skills", wed: "Algorithms Lab", thu: "DBMS Lab", fri: "Library" },
        { time: "12:30 PM", mon: "Library", tue: "Sports", wed: "Algorithms Lab", thu: "DBMS Lab", fri: "Mentoring" },
    ];

    // Mock Attendance Data
    const attendance = [
        { subject: "Data Structures", total: 40, present: 36, color: "bg-green-500" },
        { subject: "Algorithms", total: 40, present: 32, color: "bg-blue-500" },
        { subject: "DBMS", total: 38, present: 30, color: "bg-yellow-500" },
        { subject: "Operating Systems", total: 40, present: 38, color: "bg-green-500" },
        { subject: "Mathematics IV", total: 35, present: 25, color: "bg-red-500" },
    ];

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-4">
                    <button
                        onClick={() => navigate('/landing')}
                        className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <BookOpen size={20} className="text-purple-600" />
                        Academics Area
                    </h1>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-10 space-y-10">

                {/* Attendance Section */}
                <section>
                    <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <CheckCircle size={24} className="text-green-600" /> Attendance Overview
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {attendance.map((sub, idx) => {
                            const percentage = Math.round((sub.present / sub.total) * 100);
                            return (
                                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="font-bold text-slate-800 text-lg">{sub.subject}</h3>
                                            <p className="text-sm text-slate-500">{sub.present}/{sub.total} Classes</p>
                                        </div>
                                        <div className={`text-lg font-bold ${percentage < 75 ? 'text-red-600' : 'text-green-600'}`}>
                                            {percentage}%
                                        </div>
                                    </div>
                                    {/* Progress Bar */}
                                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-1000 ${sub.color}`}
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                    {percentage < 75 && (
                                        <p className="text-xs text-red-500 mt-3 flex items-center gap-1">
                                            <AlertCircle size={12} /> Low Attendance Warning
                                        </p>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </section>

                {/* Timetable Section */}
                <section>
                    <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <Clock size={24} className="text-blue-600" /> Weekly Timetable
                    </h2>
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200">
                                        <th className="p-4 font-bold text-slate-600 uppercase text-xs tracking-wider">Time</th>
                                        <th className="p-4 font-bold text-slate-600 uppercase text-xs tracking-wider">Monday</th>
                                        <th className="p-4 font-bold text-slate-600 uppercase text-xs tracking-wider">Tuesday</th>
                                        <th className="p-4 font-bold text-slate-600 uppercase text-xs tracking-wider">Wednesday</th>
                                        <th className="p-4 font-bold text-slate-600 uppercase text-xs tracking-wider">Thursday</th>
                                        <th className="p-4 font-bold text-slate-600 uppercase text-xs tracking-wider">Friday</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {timetable.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                            <td className="p-4 font-mono text-sm text-slate-500 border-r border-slate-100">{row.time}</td>
                                            <td className="p-4 text-sm font-medium text-slate-800">{row.mon}</td>
                                            <td className="p-4 text-sm font-medium text-slate-800">{row.tue}</td>
                                            <td className="p-4 text-sm font-medium text-slate-800">{row.wed}</td>
                                            <td className="p-4 text-sm font-medium text-slate-800">{row.thu}</td>
                                            <td className="p-4 text-sm font-medium text-slate-800">{row.fri}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
