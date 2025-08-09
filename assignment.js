// assignment.js
const fs = require('fs');

// Step 1: Read JSON file
const raw = fs.readFileSync('testcase.json', 'utf8');
const data = JSON.parse(raw);

// Step 2: Extract n and k
const n = parseInt(data.keys.n);
const k = parseInt(data.keys.k);

// Step 3: Decode all points
let points = [];
for (let key in data) {
    if (key === "keys") continue;
    const x = parseInt(key);
    const base = parseInt(data[key].base);
    const value = data[key].value;
    const y = parseInt(value, base); // decode from base
    points.push({ x, y });
}

// Sort by x for consistency
points.sort((a, b) => a.x - b.x);

// Step 4: Take first k points
let p = points.slice(0, k);

// Step 5: Lagrange interpolation for 3 points
function lagrange3(p0, p1, p2) {
    const x0 = p0.x, y0 = p0.y;
    const x1 = p1.x, y1 = p1.y;
    const x2 = p2.x, y2 = p2.y;

    const denom0 = (x0 - x1) * (x0 - x2);
    const denom1 = (x1 - x0) * (x1 - x2);
    const denom2 = (x2 - x0) * (x2 - x1);

    const a0 = 1 / denom0;
    const b0 = - (x1 + x2) / denom0;
    const c0 = (x1 * x2) / denom0;

    const a1 = 1 / denom1;
    const b1 = - (x0 + x2) / denom1;
    const c1 = (x0 * x2) / denom1;

    const a2 = 1 / denom2;
    const b2 = - (x0 + x1) / denom2;
    const c2 = (x0 * x1) / denom2;

    const a = y0 * a0 + y1 * a1 + y2 * a2;
    const b = y0 * b0 + y1 * b1 + y2 * b2;
    const c = y0 * c0 + y1 * c1 + y2 * c2;

    return { a, b, c };
}

const { a, b, c } = lagrange3(p[0], p[1], p[2]);

// Step 6: Output the secret c
console.log(`c = ${c}`);
