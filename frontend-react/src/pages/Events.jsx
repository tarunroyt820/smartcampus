// src/pages/Events.jsx
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Clock } from 'lucide-react';

export default function Events() {
    const navigate = useNavigate();

    const events = [
        {
            id: 1,
            title: "Christmas Eve Celebration",
            date: "Dec 24, 2025",
            time: "6:00 PM",
            location: "Auditorium",
            description: "Join us for a magical evening of carols, performances, and the grand lighting of the campus tree!",
            icon: "🎄",
            type: "festive",
            color: "bg-red-50 border-red-200"
        },
        {
            id: 2,
            title: "New Year's Welcome 2026",
            date: "Jan 1, 2026",
            time: "10:00 AM",
            location: "Main Ground",
            description: "Start the new beginning with a pledge for a greener tomorrow. Earth rotation simulation display.",
            icon: "🌍",
            type: "festive",
            color: "bg-blue-50 border-blue-200"
        },
        {
            id: 3,
            title: "Tech Symposium 2026",
            date: "Jan 15, 2026",
            time: "9:00 AM",
            location: "Smart Classroom 1",
            description: "Annual technical meet showcasing final year projects and AI innovations.",
            icon: "🤖",
            type: "academic",
            color: "bg-purple-50 border-purple-200"
        },
        {
            id: 4,
            title: "Republic Day Parade",
            date: "Jan 26, 2026",
            time: "8:00 AM",
            location: "Admin Block",
            description: "Flag hoisting ceremony followed by a march past by the NCC cadets.",
            icon: "🇮🇳",
            type: "patriotic",
            color: "bg-orange-50 border-orange-200"
        },
        {
            id: 5,
            title: "Library Book Fair",
            date: "Feb 5, 2026",
            time: "10:00 AM",
            location: "Central Library",
            description: "Explore thousands of new titles. Special discounts for students.",
            icon: "📚",
            type: "academic",
            color: "bg-emerald-50 border-emerald-200"
        }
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
                        <Calendar size={20} className="text-orange-600" />
                        Campus Events
                    </h1>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 py-10">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-slate-900">Upcoming Activities</h2>
                    <p className="text-slate-500">Don't miss out on what's happening around campus.</p>
                </div>

                <div className="space-y-6">
                    {events.map((event) => (
                        <div
                            key={event.id}
                            className={`flex flex-col md:flex-row gap-6 p-6 rounded-2xl border ${event.color} hover:shadow-lg transition-all hover:-translate-y-1 cursor-default bg-white`}
                        >
                            {/* Icon / Date Box */}
                            <div className="flex-shrink-0 flex md:flex-col items-center justify-center gap-2 md:w-32 bg-white/50 rounded-xl p-4 border border-black/5">
                                <span className="text-4xl" role="img" aria-label="icon">{event.icon}</span>
                                <div className="text-center">
                                    <p className="text-xs font-bold uppercase text-slate-500 tracking-wider">Date</p>
                                    <p className="font-bold text-slate-900 text-sm whitespace-nowrap">{event.date}</p>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="flex-1">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                                    <h3 className="text-xl font-bold text-slate-900">{event.title}</h3>
                                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full bg-slate-100 text-slate-600 uppercase tracking-wide">
                                        {event.type}
                                    </span>
                                </div>

                                <p className="text-slate-600 mb-4 leading-relaxed">
                                    {event.description}
                                </p>

                                <div className="flex items-center gap-6 text-sm font-medium text-slate-500">
                                    <div className="flex items-center gap-1.5">
                                        <Clock size={16} className="text-blue-500" />
                                        {event.time}
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <MapPin size={16} className="text-red-500" />
                                        {event.location}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
