// src/pages/MapPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Navigation, Search } from 'lucide-react';
import MapContainer from '../components/MapContainer';
import { nodes, destinations } from '../utils/graph';

export default function MapPage() {
    const navigate = useNavigate();
    const [startNode, setStartNode] = useState(0); // Default: Main Gate
    const [endNode, setEndNode] = useState(2);     // Default: Library

    return (
        <div className="flex h-screen w-full bg-slate-100 overflow-hidden font-sans">

            {/* Sidebar Control Panel */}
            <div className="w-96 bg-white shadow-2xl z-20 flex flex-col h-full border-r border-gray-200">
                <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
                    <button onClick={() => navigate('/landing')} className="flex items-center gap-2 text-sm text-blue-100 hover:text-white mb-4 transition-colors">
                        <ArrowLeft size={16} /> Back to Dashboard
                    </button>
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <Navigation /> Campus Nav
                    </h1>
                    <p className="text-blue-100 text-sm opacity-80">Find your way around</p>
                </div>

                <div className="p-6 space-y-6 flex-1 overflow-y-auto">

                    {/* Route Selection */}
                    <div className="space-y-4">
                        <div className="relative">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1 block">Start Location</label>
                            <div className="relative">
                                <select
                                    value={startNode}
                                    onChange={(e) => setStartNode(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all cursor-pointer hover:bg-white"
                                >
                                    {destinations.map(node => (
                                        <option key={node.id} value={node.id}>{node.name}</option>
                                    ))}
                                </select>
                                <div className="absolute left-3 top-3.5 text-green-600">
                                    <div className="w-3 h-3 rounded-full border-[3px] border-current" />
                                </div>
                            </div>
                            {/* Description */}
                            <p className="text-xs text-gray-400 mt-1 ml-1 italic">
                                {destinations.find(n => n.id == startNode)?.description}
                            </p>
                        </div>

                        <div className="flex justify-center -my-2 relative z-10">
                            <div className="bg-gray-200 p-1 rounded-full">
                                <div className="w-1 h-4 bg-gray-400 rounded-full" />
                            </div>
                        </div>

                        <div className="relative">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1 block">Destination</label>
                            <div className="relative">
                                <select
                                    value={endNode}
                                    onChange={(e) => setEndNode(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all cursor-pointer hover:bg-white"
                                >
                                    {destinations.map(node => (
                                        <option key={node.id} value={node.id}>{node.name}</option>
                                    ))}
                                </select>
                                <div className="absolute left-3 top-3.5 text-red-500 pl-0.5">
                                    <Search size={16} />
                                </div>
                            </div>
                            {/* Description */}
                            <p className="text-xs text-gray-400 mt-1 ml-1 italic">
                                {destinations.find(n => n.id == endNode)?.description}
                            </p>
                        </div>
                    </div>

                    {/* Quick Suggestions */}
                    <div className="mt-8">
                        <h3 className="text-sm font-bold text-gray-400 uppercase mb-3">Quick Routes</h3>
                        <div className="space-y-2">
                            <button
                                onClick={() => { setStartNode(1); setEndNode(2); }}
                                className="w-full text-left p-3 text-sm bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors flex justify-between group"
                            >
                                <span>Admin Block ➔ Library</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity">Go</span>
                            </button>
                            <button
                                onClick={() => { setStartNode(9); setEndNode(13); }}
                                className="w-full text-left p-3 text-sm bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors flex justify-between group"
                            >
                                <span>Boys Hostel ➔ Sports Ground</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity">Go</span>
                            </button>
                            <button
                                onClick={() => { setStartNode(0); setEndNode(6); }}
                                className="w-full text-left p-3 text-sm bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors flex justify-between group"
                            >
                                <span>Main Gate ➔ Auditorium</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity">Go</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-gray-50 border-t border-gray-200 text-center">
                    <p className="text-xs text-gray-400">Smart Campus v1.0</p>
                </div>
            </div>

            {/* Map Area */}
            <div className="flex-1 relative bg-slate-200">
                <MapContainer startId={startNode} endId={endNode} />
            </div>
        </div>
    );
}
