// src/utils/graph.js

// --- CAMPUS CONFIGURATION ---
// Canvas Size: 1800 x 1400 (Scaled 1.5x)
// Topology: Mesh Network (Logical walking paths between all zones)

export const nodes = [
    // --- ENTRY (Bottom Center) ---
    { id: 0, name: "Main Gate", x: 900, y: 1250, type: "entry", floors: 1, description: "Main entry point to the campus." },

    // --- ACADEMIC ZONE (Top / North) ---
    { id: 1, name: "Admin Block", x: 900, y: 150, type: "academic", floors: 4, description: "Administrative offices and Registrar." },
    { id: 2, name: "Central Library", x: 600, y: 300, type: "academic", floors: 3, description: "24/7 Library and Study Center." },
    { id: 3, name: "Data Center (CS)", x: 1200, y: 300, type: "academic", floors: 5, description: "Computer Science Dept & Server Room." },
    { id: 4, name: "Smart Class Complex", x: 300, y: 225, type: "academic", floors: 2, description: "Lecture halls equipped with smart boards." },
    { id: 5, name: "Research Lab", x: 1500, y: 225, type: "academic", floors: 3, description: "Advanced Research and Innovation center." },

    // --- AMENITIES (Center) ---
    { id: 6, name: "Auditorium", x: 900, y: 600, type: "academic", floors: 2, description: "Main hall for events and seminars." },
    { id: 7, name: "Cafeteria", x: 675, y: 750, type: "service", floors: 1, description: "Multi-cuisine food court." },
    { id: 8, name: "Student Center", x: 1125, y: 750, type: "service", floors: 2, description: "Club rooms and recreational area." },

    // --- RESIDENTIAL (Left / West) ---
    { id: 9, name: "Boys Hostel A", x: 225, y: 600, type: "residential", floors: 6, description: "Senior boys hostel." },
    { id: 10, name: "Boys Hostel B", x: 225, y: 825, type: "residential", floors: 6, description: "Junior boys hostel." },
    { id: 11, name: "Girls Hostel", x: 225, y: 1050, type: "residential", floors: 7, description: "Main girls hostel with mess." },
    { id: 12, name: "Staff Quarters", x: 150, y: 1200, type: "residential", floors: 4, description: "Faculty residence." },

    // --- SPORTS (Right / East) ---
    { id: 13, name: "Main Ground", x: 1500, y: 600, type: "sports", floors: 0, description: "Cricket and Football ground." },
    { id: 14, name: "Indoor Stadium", x: 1575, y: 825, type: "sports", floors: 2, description: "Badminton, TT, and Gym." },
    { id: 15, name: "Basketball Court", x: 1575, y: 1050, type: "sports", floors: 0, description: "Outdoor courts." },

    // --- SERVICES (Scatter) ---
    { id: 16, name: "Medical Center", x: 450, y: 1125, type: "service", floors: 1, description: "24/7 Emergency and Pharmacy." },
    { id: 17, name: "Bank & ATM", x: 1350, y: 1125, type: "service", floors: 1, description: "Campus Bank Branch." },
    { id: 18, name: "Guest House", x: 450, y: 450, type: "service", floors: 3, description: "VIP accommodation." },
];

export const destinations = nodes;

// --- EDGES ---
// Mesh Topology:
// - Neighbors: Low weight (10-20)
// - Main Avenues: Medium weight (30-40)
// - Long Distance shortcuts: High weight (but shorter than detour)

const rawEdges = [
    // 1. MAIN ARTERIES (Vertical Spine)
    { from: 0, to: 6, weight: 60 }, // Gate -> Audi
    { from: 6, to: 1, weight: 60 }, // Audi -> Admin

    // 2. ACADEMIC HUB (Top Mesh)
    { from: 1, to: 2, weight: 20 }, // Admin - Library
    { from: 1, to: 3, weight: 20 }, // Admin - Data Center
    { from: 2, to: 4, weight: 15 }, // Library - Smart Class
    { from: 3, to: 5, weight: 15 }, // Data Center - Research
    { from: 2, to: 18, weight: 25 }, // Library - Guest House
    { from: 18, to: 6, weight: 30 }, // Guest House - Audi

    // 3. CENTRAL HUB (Amenities)
    { from: 6, to: 7, weight: 15 }, // Audi - Cafe (Close!)
    { from: 6, to: 8, weight: 15 }, // Audi - Student Center (Close!)
    { from: 7, to: 8, weight: 20 }, // Cafe - Student Center (Direct)

    // 4. RESIDENTIAL CONNECT (Left)
    { from: 0, to: 12, weight: 40 }, // Gate - Staff Q
    { from: 12, to: 11, weight: 20 }, // Staff - Girls H
    { from: 11, to: 10, weight: 20 }, // Girls H - Boys B
    { from: 10, to: 9, weight: 20 }, // Boys B - Boys A
    { from: 9, to: 18, weight: 30 }, // Boys A - Guest House

    // Cross connections (Left to Center)
    { from: 11, to: 16, weight: 15 }, // Girls H - Medical
    { from: 16, to: 0, weight: 30 }, // Medical - Gate
    { from: 10, to: 7, weight: 35 }, // Boys B - Cafe
    { from: 9, to: 2, weight: 50 }, // Boys A - Library (Direct Academic Path)

    // 5. SPORTS CONNECT (Right)
    { from: 0, to: 17, weight: 40 }, // Gate - Bank
    { from: 17, to: 15, weight: 20 }, // Bank - BBall
    { from: 15, to: 14, weight: 20 }, // BBall - Indoor
    { from: 14, to: 13, weight: 20 }, // Indoor - Ground
    { from: 13, to: 5, weight: 50 }, // Ground - Research (Direct Academic Path)

    // Cross connections (Right to Center)
    { from: 17, to: 8, weight: 40 }, // Bank - Student Center
    { from: 13, to: 8, weight: 35 }, // Ground - Student Center

    // 6. LONG DIAGONALS (Shortcuts)
    { from: 7, to: 2, weight: 40 }, // Cafe - Library
    { from: 8, to: 3, weight: 40 }, // Student Center - Data Center
    { from: 0, to: 7, weight: 50 }, // Gate - Cafe
    { from: 0, to: 8, weight: 50 }, // Gate - Student Center
];

export const edges = rawEdges;

// Dijkstra Algorithm
export function findPath(srcId, destId) {
    const n = nodes.length;
    // Max ID handling
    const maxId = Math.max(...nodes.map(n => n.id)) + 1;

    const dist = Array(maxId).fill(Infinity);
    const visited = Array(maxId).fill(false);
    const parent = Array(maxId).fill(-1);

    dist[srcId] = 0;

    for (let count = 0; count < maxId; count++) {
        let u = -1;
        // Find min distance node
        for (let i = 0; i < maxId; i++) {
            // Check if node exists to be safe
            if (nodes.find(n => n.id === i) && !visited[i] && (u === -1 || dist[i] < dist[u])) {
                u = i;
            }
        }

        if (u === -1 || dist[u] === Infinity) break;
        visited[u] = true;
        if (u === destId) break;

        // Neighbor check
        edges.forEach(edge => {
            if (edge.from === u) {
                const v = edge.to;
                if (!visited[v] && dist[u] + edge.weight < dist[v]) {
                    dist[v] = dist[u] + edge.weight;
                    parent[v] = u;
                }
            } else if (edge.to === u) {
                const v = edge.from;
                if (!visited[v] && dist[u] + edge.weight < dist[v]) {
                    dist[v] = dist[u] + edge.weight;
                    parent[v] = u;
                }
            }
        });
    }

    const path = [];
    let crawl = destId;
    if (dist[destId] === Infinity) return null;

    while (crawl !== -1) {
        path.push(crawl);
        crawl = parent[crawl];
    }
    path.reverse();

    const pathNodes = path.map(id => nodes.find(n => n.id === id));

    // Instructions
    const instructions = [];
    if (pathNodes.length > 0) {
        instructions.push(`Start at ${pathNodes[0].name}`);
        for (let i = 0; i < pathNodes.length - 1; i++) {
            instructions.push(`Go from ${pathNodes[i].name} to ${pathNodes[i + 1].name}`);
        }
        instructions.push(`You have arrived at ${pathNodes[pathNodes.length - 1].name}`);
    }

    return { path: pathNodes, distance: dist[destId], instructions };
}
