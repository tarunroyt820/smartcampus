/* eslint-disable react/prop-types */
// src/components/MapContainer.jsx
import { useRef, useEffect, useState, useMemo } from 'react';
import { nodes, findPath, edges } from '../utils/graph'; // Import edges for visualization
import NavigationPanel from './NavigationPanel';

export default function MapContainer({ startId, endId }) {
    const [route, setRoute] = useState(null);
    const containerRef = useRef(null);

    // Generate random trees once
    const trees = useMemo(() => {
        const t = [];
        for (let i = 0; i < 100; i++) { // Increased tree count for larger map
            t.push({
                x: Math.random() * 1800,
                y: Math.random() * 1400,
                size: 20 + Math.random() * 25
            });
        }
        return t;
    }, []);

    useEffect(() => {
        if (startId !== null && endId !== null && startId !== undefined && endId !== undefined) {
            if (startId == endId) {
                setRoute(null);
                return;
            }
            const result = findPath(parseInt(startId), parseInt(endId));
            setRoute(result);
        } else {
            setRoute(null);
        }
    }, [startId, endId]);

    const getPathData = () => {
        if (!route || !route.path) return "";
        return route.path.reduce((acc, node, i) => {
            const cmd = i === 0 ? 'M' : 'L';
            return `${acc} ${cmd} ${node.x} ${node.y}`;
        }, "");
    };

    return (
        <div className="relative w-full h-full bg-slate-100 overflow-auto flex justify-center p-8">

            {/* Navigation Panel */}
            <NavigationPanel
                instructions={route?.instructions}
                distance={route?.distance}
            />

            {/* Abstract Map Content */}
            <div
                ref={containerRef}
                className="relative shadow-2xl rounded-xl overflow-hidden bg-[#e6f2e6] border border-slate-300 shrink-0"
                style={{ width: '1800px', height: '1400px' }}
            >
                {/* Grass Pattern / Grid */}
                <div className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: 'radial-gradient(#86efac 2px, transparent 2px)',
                        backgroundSize: '30px 30px'
                    }}
                />

                <svg className="absolute top-0 left-0 w-full h-full z-10">
                    <defs>
                        <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
                            <polygon points="0 0, 6 2, 0 4" fill="#2563eb" />
                        </marker>
                    </defs>

                    {/* Environmental: Trees */}
                    {trees.map((tree, i) => (
                        <circle
                            key={`tree-${i}`}
                            cx={tree.x}
                            cy={tree.y}
                            r={tree.size}
                            fill="#22c55e"
                            opacity="0.3"
                        />
                    ))}

                    {/* Network Lines (Roads) */}
                    {edges.map((edge, i) => {
                        const start = nodes.find(n => n.id === edge.from);
                        const end = nodes.find(n => n.id === edge.to);
                        if (!start || !end) return null;

                        const isExpress = edge.from === 0 || edge.to === 0;

                        return (
                            <line
                                key={`edge-${i}`}
                                x1={start.x}
                                y1={start.y}
                                x2={end.x}
                                y2={end.y}
                                stroke={isExpress ? "#94a3b8" : "#cbd5e1"}
                                strokeWidth={isExpress ? 12 : 8}
                                strokeLinecap="round"
                                opacity="0.6"
                            />
                        )
                    })}

                    {/* Active Route Path */}
                    {route && (
                        <path
                            d={getPathData()}
                            fill="none"
                            stroke="#2563eb"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeDasharray="15,10"
                            markerEnd="url(#arrowhead)"
                            className="animate-[dash_1s_linear_infinite]"
                        />
                    )}

                    {/* Styles for animation */}
                    <style>
                        {`
                           @keyframes dash {
                             to { stroke-dashoffset: -25; }
                           }
                        `}
                    </style>

                    {/* Blocks of Nodes */}
                    {nodes.map(node => {
                        const isStart = parseInt(startId) == node.id;
                        const isEnd = parseInt(endId) == node.id;
                        const isActive = isStart || isEnd;

                        // Color Categories
                        const getStyle = (type) => {
                            switch (type) {
                                case 'academic': return { fill: '#bfdbfe', stroke: '#3b82f6', text: '#1e3a8a' }; // Blue
                                case 'service': return { fill: '#fef08a', stroke: '#eab308', text: '#713f12' }; // Yellow
                                case 'residential': return { fill: '#ddd6fe', stroke: '#8b5cf6', text: '#4c1d95' }; // Purple
                                case 'sports': return { fill: '#bbf7d0', stroke: '#22c55e', text: '#14532d' }; // Green
                                case 'entry': return { fill: '#e2e8f0', stroke: '#475569', text: '#0f172a' }; // Slate
                                default: return { fill: 'white', stroke: '#94a3b8', text: '#475569' };
                            }
                        };

                        const style = getStyle(node.type);

                        // Dimensions based on floors (Simulated height)
                        const width = 140;
                        const height = 80 + (node.floors * 5);

                        return (
                            <g key={node.id} onClick={() => console.log(node.name)}>
                                {/* Shadow */}
                                <rect
                                    x={node.x - width / 2 + 5}
                                    y={node.y - height / 2 + 5}
                                    width={width}
                                    height={height}
                                    rx="8"
                                    fill="black"
                                    opacity="0.1"
                                />

                                {/* Building Body */}
                                <rect
                                    x={node.x - width / 2}
                                    y={node.y - height / 2}
                                    width={width}
                                    height={height}
                                    rx="8"
                                    fill={isActive ? (isStart ? '#4ade80' : '#f87171') : style.fill}
                                    stroke={isActive ? (isStart ? '#15803d' : '#b91c1c') : style.stroke}
                                    strokeWidth={isActive ? 4 : 2}
                                    className="transition-all duration-300"
                                />

                                {/* Floors Indicator (Lines) */}
                                {Array.from({ length: node.floors }).map((_, idx) => (
                                    <line
                                        key={idx}
                                        x1={node.x - width / 2 + 10}
                                        y1={node.y + height / 2 - 15 - (idx * 10)}
                                        x2={node.x + width / 2 - 10}
                                        y2={node.y + height / 2 - 15 - (idx * 10)}
                                        stroke={isActive ? 'white' : style.stroke}
                                        strokeWidth="1"
                                        opacity="0.5"
                                    />
                                ))}

                                {/* Text Label */}
                                <foreignObject
                                    x={node.x - width / 2}
                                    y={node.y - height / 2}
                                    width={width}
                                    height={height}
                                    className="pointer-events-none"
                                >
                                    <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center">
                                        <span className={`text-xs font-bold leading-tight ${isActive ? 'text-white' : ''}`} style={{ color: isActive ? 'white' : style.text }}>
                                            {node.name}
                                        </span>
                                        {node.floors > 0 && (
                                            <span className={`text-[10px] mt-1 opacity-80 ${isActive ? 'text-white' : ''}`} style={{ color: isActive ? 'white' : style.text }}>
                                                {node.floors} Floors
                                            </span>
                                        )}
                                    </div>
                                </foreignObject>
                            </g>
                        )
                    })}
                </svg>
            </div>
        </div>
    );
}
