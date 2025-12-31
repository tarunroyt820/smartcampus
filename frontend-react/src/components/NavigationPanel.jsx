/* eslint-disable react/prop-types */
// src/components/NavigationPanel.jsx

export default function NavigationPanel({ instructions, distance, onReset }) {
    if (!instructions || instructions.length === 0) return null;

    return (
        <div className="fixed top-24 right-8 w-80 bg-white/95 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/50 z-50 animate-fade-in-down">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <span className="w-2 h-6 bg-blue-600 rounded-full" />
                    Directions
                </h2>
            </div>

            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                {instructions.map((step, index) => (
                    <div key={index} className="flex gap-4 group">
                        {/* Timeline Line */}
                        <div className="flex flex-col items-center">
                            <div className={`w-3 h-3 rounded-full border-2 ${index === 0 ? 'bg-green-500 border-green-500' : index === instructions.length - 1 ? 'bg-red-500 border-red-500' : 'bg-white border-slate-300'}`} />
                            {index !== instructions.length - 1 && (
                                <div className="w-0.5 h-full bg-slate-200 my-1 group-hover:bg-blue-200 transition-colors" />
                            )}
                        </div>

                        <p className="text-slate-600 text-sm font-medium pt-0.5 pb-4 leading-relaxed">
                            {step}
                        </p>
                    </div>
                ))}
            </div>

            {distance !== undefined && (
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-end">
                    <div>
                        <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">Distance</p>
                        <p className="text-2xl font-black text-slate-800">{distance}m</p>
                    </div>
                    <div className="text-xs text-slate-400">
                        approx. {Math.ceil(distance / 80)} min walk
                    </div>
                </div>
            )}
        </div>
    );
}
