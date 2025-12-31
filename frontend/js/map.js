// Replace your existing js/map.js with this file
// Uses canvas id="campusMap" and a div id="stepList" in map.html. 
// Works with the locations & route endpoints you already have. 
// References: map.html and styles.css. :contentReference[oaicite:5]{index=5} :contentReference[oaicite:6]{index=6}

const canvas = document.getElementById("campusMap");
const ctx = canvas.getContext("2d");

let nodes = [];
let backendCoords = [];
let backendColors = [];
let path = [];

// Load coords & colors from localStorage (set by home.js) as a fallback
const storedCoords = JSON.parse(localStorage.getItem("coords") || "null");
const storedColors = JSON.parse(localStorage.getItem("colors") || "null");

// Safety check
if (!storedCoords || !storedColors) {
  // If not present, we'll still try to fetch from backend in loadData,
  // but warn user and redirect if nothing is available later.
  console.warn("No coords/colors in localStorage - will fetch from backend.");
}

// Go back
function goBack() {
  window.location.href = "home.html";
}

// ---------- geometry / helpers ----------

function cloneCoords(coords) {
  return coords.map(c => ({ x: c.x, y: c.y }));
}

// Small iterative overlap resolver for rendering only.
// Leaves the original backend coords untouched (used for routing).
function resolveOverlaps(coords, nodeWidth = 80, nodeHeight = 60, iterations = 12) {
  const w = nodeWidth, h = nodeHeight;
  for (let it = 0; it < iterations; it++) {
    let moved = false;
    for (let i = 0; i < coords.length; i++) {
      for (let j = i + 1; j < coords.length; j++) {
        const a = coords[i], b = coords[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const absDx = Math.abs(dx), absDy = Math.abs(dy);
        const overlapX = (w) - absDx;
        const overlapY = (h) - absDy;
        if (overlapX > 0 && overlapY > 0) {
          // push apart along the vector between centers
          const pushX = (overlapX / 2) * (dx === 0 ? (Math.random() - 0.5) : (dx / absDx));
          const pushY = (overlapY / 2) * (dy === 0 ? (Math.random() - 0.5) : (dy / absDy));
          a.x -= pushX;
          a.y -= pushY;
          b.x += pushX;
          b.y += pushY;
          moved = true;
        }
      }
    }
    if (!moved) break;
  }
  return coords;
}

function distanceBetween(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function angleToDirection(angleRad) {
  // angleRad from Math.atan2(dy, dx) where +x right, +y down (screen coords).
  let deg = (angleRad * 180) / Math.PI;
  // normalize to 0..360
  deg = (deg + 360) % 360;
  if (deg >= 337.5 || deg < 22.5) return { label: "East →", short: "E" };
  if (deg >= 22.5 && deg < 67.5) return { label: "Northeast ↗", short: "NE" };
  if (deg >= 67.5 && deg < 112.5) return { label: "North ↑", short: "N" };
  if (deg >= 112.5 && deg < 157.5) return { label: "Northwest ↖", short: "NW" };
  if (deg >= 157.5 && deg < 202.5) return { label: "West ←", short: "W" };
  if (deg >= 202.5 && deg < 247.5) return { label: "Southwest ↙", short: "SW" };
  if (deg >= 247.5 && deg < 292.5) return { label: "South ↓", short: "S" };
  return { label: "Southeast ↘", short: "SE" };
}

// build human friendly grouped instructions from path indices
function pathToInstructions(pathIndices, coords) {
  if (!pathIndices || pathIndices.length < 2) return [];
  const steps = [];
  for (let i = 0; i < pathIndices.length - 1; i++) {
    const a = coords[pathIndices[i]];
    const b = coords[pathIndices[i + 1]];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const ang = Math.atan2(dy, dx);
    const dir = angleToDirection(ang);
    const dist = distanceBetween(a, b);
    steps.push({ dir, dist, from: pathIndices[i], to: pathIndices[i + 1] });
  }

  // group consecutive with same short direction
  const grouped = [];
  let cur = null;
  for (const s of steps) {
    if (!cur) {
      cur = { dir: s.dir, dist: s.dist, segments: [{ from: s.from, to: s.to }] };
    } else if (s.dir.short === cur.dir.short) {
      cur.dist += s.dist;
      cur.segments.push({ from: s.from, to: s.to });
    } else {
      grouped.push(cur);
      cur = { dir: s.dir, dist: s.dist, segments: [{ from: s.from, to: s.to }] };
    }
  }
  if (cur) grouped.push(cur);

  return grouped.map((g, i) => {
    const distRounded = Math.round(g.dist);
    const nodesPassed = g.segments.length;
    return {
      text: `${i + 1}. Go ${g.dir.label} for ~${distRounded} px (${nodesPassed} step${nodesPassed > 1 ? "s" : ""})`,
      dir: g.dir.label,
      distancePx: g.dist,
      segments: g.segments
    };
  });
}

// ---------- canvas drawing helpers ----------

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  // returns number of lines drawn. center-aligned is handled by caller
  const words = text.split(' ');
  let line = '';
  let lines = [];
  for (let n = 0; n < words.length; n++) {
    const testLine = line + (line ? ' ' : '') + words[n];
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && line) {
      lines.push(line);
      line = words[n];
    } else {
      line = testLine;
    }
  }
  if (line) lines.push(line);

  // if still too many chars in one long word, force split to avoid overflow
  for (let i = 0; i < lines.length; i++) {
    if (ctx.measureText(lines[i]).width > maxWidth) {
      // break into approximate substrings
      const charsPerLine = Math.max(4, Math.floor(lines[i].length * (maxWidth / ctx.measureText(lines[i]).width)));
      const s = lines[i];
      const newLines = [];
      for (let j = 0; j < s.length; j += charsPerLine) newLines.push(s.substr(j, charsPerLine));
      lines.splice(i, 1, ...newLines);
      i += newLines.length - 1;
    }
  }

  // draw so text block is vertically centered by caller; we draw from top-left (x,y)
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], x, y + (i * lineHeight));
  }
  return lines.length;
}

// ---------- render pipeline ----------

function drawMap(visualCoords) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const nodeW = 80;
  const nodeH = 60;
  ctx.textBaseline = "top";

  for (let i = 0; i < nodes.length; i++) {
    const v = visualCoords[i];
    const color = backendColors[i % backendColors.length] || "#9ad0f5";

    // rectangle centered at v.x, v.y
    const left = Math.round(v.x - nodeW / 2);
    const top = Math.round(v.y - nodeH / 2);

    ctx.fillStyle = color;
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1;
    roundRect(ctx, left, top, nodeW, nodeH, 6, true, false);

    // label: centered and wrapped
    ctx.fillStyle = "black";
    // dynamic font size depending on length
    const name = nodes[i] || "";
    let fontSize = 12;
    if (name.length > 20) fontSize = 10;
    ctx.font = `${fontSize}px Arial`;
    const maxTextW = nodeW - 10;
    const lineHeight = fontSize + 2;
    // compute text block height and top offset for vertical centering
    const wordsApprox = name.split(' ').length;
    // temporarily measure lines using a hidden calculation: we simulate by splitting as wrapText would
    // but we keep it simple and just estimate lines = ceil(width / maxTextW)
    // instead call wrapText to an offscreen by saving context and measuring
    ctx.save();
    ctx.textAlign = "left";
    // we'll compute lines first without drawing by building them similarly
    const savedFill = ctx.fillStyle;
    // compute line count by measuring
    const lines = measureWrappedLines(ctx, name, maxTextW);
    ctx.restore();

    // now draw actual text centered
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    const textBlockHeight = lines * lineHeight;
    const startY = v.y - textBlockHeight / 2;
    const startX = v.x;
    // draw each line
    const splitLines = splitIntoLines(ctx, name, maxTextW);
    for (let li = 0; li < splitLines.length; li++) {
      ctx.fillText(splitLines[li], startX, startY + li * lineHeight);
    }
  }
}

// rounded rect helper
function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  if (typeof stroke === 'undefined') stroke = true;
  if (typeof r === 'undefined') r = 5;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

function measureWrappedLines(ctx, text, maxWidth) {
  // returns number of lines if wrapped
  const lines = splitIntoLines(ctx, text, maxWidth);
  return lines.length;
}

function splitIntoLines(ctx, text, maxWidth) {
  const words = text.split(' ');
  let line = '';
  const out = [];
  for (let n = 0; n < words.length; n++) {
    const testLine = line ? (line + ' ' + words[n]) : words[n];
    const tm = ctx.measureText(testLine).width;
    if (tm > maxWidth && line) {
      out.push(line);
      line = words[n];
    } else {
      line = testLine;
    }
  }
  if (line) out.push(line);
  // force-split any line that still exceeds width by chopping
  for (let i = 0; i < out.length; i++) {
    if (ctx.measureText(out[i]).width > maxWidth) {
      const s = out[i];
      const charsPer = Math.max(4, Math.floor(s.length * (maxWidth / ctx.measureText(s).width)));
      const parts = [];
      for (let j = 0; j < s.length; j += charsPer) parts.push(s.substr(j, charsPer));
      out.splice(i, 1, ...parts);
      i += parts.length - 1;
    }
  }
  return out;
}

function drawPath(visualCoords) {
  if (!path || path.length < 1) return;
  ctx.strokeStyle = "red";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(visualCoords[path[0]].x, visualCoords[path[0]].y);
  for (let i = 1; i < path.length; i++) {
    const p = visualCoords[path[i]];
    ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();

  // small numbered markers
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "#b30000";
  ctx.lineWidth = 2;
  for (let i = 0; i < path.length; i++) {
    const p = visualCoords[path[i]];
    ctx.beginPath();
    ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#000";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(i + 1), p.x, p.y);
    ctx.fillStyle = "#fff";
  }
}

// ---------- directions UI ----------

function showDirectionsFromPath(pathIndices, coords) {
  const stepsDiv = document.getElementById("stepList");
  stepsDiv.innerHTML = "";

  if (!pathIndices || pathIndices.length < 2) {
    const m = document.createElement("div");
    m.className = "step";
    m.textContent = "No route available / destination unreachable.";
    stepsDiv.appendChild(m);
    return;
  }

  const instr = pathToInstructions(pathIndices, coords);
  instr.forEach(it => {
    const d = document.createElement("div");
    d.className = "step";
    d.textContent = it.text;
    stepsDiv.appendChild(d);
  });
}

// ---------- load & run ----------

async function loadData() {
  // Fetch location names + coords (backend)
  let res1 = await fetch("http://localhost:3000/locations");
  if (!res1.ok) {
    alert("Failed to fetch locations from backend.");
    return;
  }
  let data1 = await res1.json();
  nodes = data1.nodes || [];
  backendCoords = data1.coords || storedCoords || [];
  backendColors = data1.colors || storedColors || ["#f99", "#9f9", "#99f", "#ff9", "#9ff"];

  if (!backendCoords || backendCoords.length !== nodes.length) {
    // fallback: try stored coords
    if (storedCoords && storedCoords.length === nodes.length) {
      backendCoords = storedCoords;
    } else {
      alert("Coordinate data missing or malformed. Please open the Home page first.");
      window.location.href = "home.html";
      return;
    }
  }

  // Get route (start at 0)
  const src = 0; // main gate
  const dest = parseInt(localStorage.getItem("destination"));
  if (Number.isNaN(dest)) {
    alert("No destination selected.");
    window.location.href = "home.html";
    return;
  }

  let res2 = await fetch("http://localhost:3000/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ src, dest })
  });

  if (!res2.ok) {
    // show user friendly msg and still draw map
    console.warn("Route request failed", await res2.text());
    path = [];
  } else {
    let data2 = await res2.json();
    path = data2.path || [];
  }

  // Make visual coords copy and resolve overlaps for labels/boxes
  let visualCoords = cloneCoords(backendCoords);
  visualCoords = resolveOverlaps(visualCoords, 80, 60, 12);

  // Draw everything
  drawMap(visualCoords);
  drawPath(visualCoords);
  showDirectionsFromPath(path, backendCoords);
}

// initial run
loadData();
