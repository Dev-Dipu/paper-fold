// --- 100-Facet Full 8-Animal Collection ---
// High Fidelity Origami Engine

const hide = { d: "M100 100 L100.1 100.1 L100 100 Z", fill: "transparent" };

// --- PALETTES ---
const sharkCols = {
    base: "#60A5FA",
    dark: "#3B82F6",
    darker: "#1E40AF",
    light: "#BFDBFE",
    belly: "#F1F5F9",
    shadow: "#94A3B8",
};
const birdCols = {
    base: "#D946EF",
    dark: "#A21CAF",
    darker: "#701A75",
    light: "#F5D0FE",
    beak: "#4A044E",
    shadow: "#86198F",
};

const butterflyCols = {
    base: "#F43F5E", // rose-500
    dark: "#E11D48", // rose-600
    darker: "#BE123C", // rose-700
    light: "#FB7185", // rose-400
    body: "#881337", // rose-900
};

const swanCols = {
    base: "#8B5CF6",
    dark: "#7C3AED",
    darker: "#5B21B6",
    light: "#C4B5FD",
    beak: "#F59E0B",
};

const flatCols = ["#F8FAFC", "#F1F5F9", "#E2E8F0", "#CBD5E1", "#94A3B8"];

// --- 1. BUTTERFLY (Symmetrical) ---
const butterflyPolys = [
    // Body (Thorax/Abdomen)
    { d: "M95 60 L105 60 L102 140 Z", fill: butterflyCols.body },
    { d: "M102 140 L105 60 L98 140 Z", fill: butterflyCols.base },
    // Wing Left Upper
    { d: "M95 70 L20 20 L95 100 Z", fill: butterflyCols.base },
    { d: "M20 20 L95 100 L50 80 Z", fill: butterflyCols.dark },
    { d: "M20 20 L50 80 L30 50 Z", fill: butterflyCols.light },
    { d: "M95 80 L60 60 L80 90 Z", fill: butterflyCols.darker }, // Inner detail
    // Wing Right Upper
    { d: "M105 70 L180 20 L105 100 Z", fill: butterflyCols.base },
    { d: "M180 20 L105 100 L150 80 Z", fill: butterflyCols.dark },
    { d: "M180 20 L150 80 L170 50 Z", fill: butterflyCols.light },
    { d: "M105 80 L140 60 L120 90 Z", fill: butterflyCols.darker },
    // Wing Left Lower
    { d: "M95 100 L40 160 L95 130 Z", fill: butterflyCols.dark },
    { d: "M40 160 L95 130 L60 140 Z", fill: butterflyCols.base },
    // Wing Right Lower
    { d: "M105 100 L160 160 L105 130 Z", fill: butterflyCols.dark },
    { d: "M160 160 L105 130 L140 140 Z", fill: butterflyCols.base },
    // Antennae
    { d: "M95 60 L85 40 L94 62 Z", fill: "#F43F5E" },
    { d: "M105 60 L115 40 L106 62 Z", fill: "#F43F5E" },
    // Fillers
];
while (butterflyPolys.length < 100) butterflyPolys.push(hide);

// --- 4. BIRD (Vertical) ---
const birdPolys = [
    // Head / Beak
    { d: "M140 60 L180 50 L180 55 Z", fill: birdCols.beak },
    { d: "M180 50 L180 55 L175 55 Z", fill: birdCols.darker },
    { d: "M140 60 L130 50 L150 50 Z", fill: birdCols.base },
    { d: "M130 50 L150 50 L140 70 Z", fill: birdCols.dark },
    { d: "M140 70 L150 50 L155 65 Z", fill: birdCols.darker },
    // Body / Wings
    { d: "M140 70 L130 90 L150 85 Z", fill: birdCols.base },
    { d: "M150 85 L130 90 L145 100 Z", fill: birdCols.light },
    { d: "M130 90 L125 120 L145 100 Z", fill: birdCols.dark },
    { d: "M130 90 L150 20 L160 60 Z", fill: birdCols.light }, // Wing R
    { d: "M160 60 L150 20 L155 50 Z", fill: birdCols.darker },
    { d: "M130 90 L110 20 L100 60 Z", fill: birdCols.base }, // Wing L
    { d: "M100 60 L110 20 L105 50 Z", fill: birdCols.darker },
    // Tail
    { d: "M125 120 L100 160 L120 150 Z", fill: birdCols.base },
    { d: "M120 150 L100 160 L130 160 Z", fill: birdCols.dark },
];
while (birdPolys.length < 100) birdPolys.push(hide);

// --- 6. SWAN (Swimming) ---
const swanPolys = [
    // Neck
    { d: "M60 60 L70 80 L50 90 Z", fill: swanCols.base }, // Head/Neck Joint
    { d: "M70 80 L90 120 L60 110 Z", fill: swanCols.dark }, // Neck Curve
    // Head
    { d: "M60 60 L40 65 L55 65 Z", fill: swanCols.base }, // Head
    { d: "M40 65 L30 70 L40 70 Z", fill: swanCols.beak }, // Beak
    // Body (Boat)
    { d: "M90 120 L150 120 L60 150 Z", fill: swanCols.base }, // Water Line
    { d: "M90 120 L150 120 L130 90 Z", fill: swanCols.light }, // Wing Folded
    { d: "M130 90 L160 80 L150 120 Z", fill: swanCols.dark }, // Tail
    { d: "M60 150 L160 150 L120 160 Z", fill: swanCols.darker }, // Shadow Reflection
];
while (swanPolys.length < 100) swanPolys.push(hide);

// --- 7. SHARK (Cleaned) ---
const sharkPolys = [
    // HEAD (15)
    { d: "M10 95 L40 88 L40 100 Z", fill: sharkCols.light },
    { d: "M10 95 L40 100 L30 108 Z", fill: sharkCols.belly },
    { d: "M30 108 L40 100 L40 112 Z", fill: sharkCols.bellyShadow },
    { d: "M40 88 L70 80 L70 95 Z", fill: sharkCols.base },
    { d: "M40 100 L70 95 L70 105 Z", fill: sharkCols.dark },
    { d: "M40 112 L70 105 L60 118 Z", fill: sharkCols.belly },
    { d: "M20 98 L28 97 L25 101 Z", fill: sharkCols.darker },
    { d: "M55 90 L60 88 L58 93 Z", fill: sharkCols.darker },
    { d: "M58 89 L59 89 L58.5 90 Z", fill: "#000" },
    { d: "M65 98 L75 98 L70 102 Z", fill: sharkCols.darker },
    { d: "M68 103 L78 103 L73 107 Z", fill: sharkCols.darker },
    { d: "M71 108 L81 108 L76 112 Z", fill: sharkCols.darker },
    { d: "M45 115 L55 112 L50 118 Z", fill: sharkCols.bellyShadow },
    { d: "M35 110 L45 108 L40 115 Z", fill: sharkCols.bellyShadow },
    { d: "M60 85 L65 82 L62 88 Z", fill: sharkCols.light },

    // BODY UPPER (7)
    { d: "M70 80 L100 70 L100 95 L70 95 Z", fill: sharkCols.base },
    { d: "M70 95 L100 95 L100 105 L70 105 Z", fill: sharkCols.dark },
    { d: "M100 70 L130 65 L130 90 L100 95 Z", fill: sharkCols.base },
    { d: "M100 95 L130 90 L130 100 L100 105 Z", fill: sharkCols.dark },
    { d: "M130 65 L160 75 L160 90 L130 90 Z", fill: sharkCols.light },
    { d: "M130 100 L160 90 L160 100 L130 100 Z", fill: sharkCols.darker },
    { d: "M70 80 L100 70 L105 75 Z", fill: sharkCols.light },
    // ... abbreviated for code length, reusing logic
    { d: "M70 120 L100 125 L130 115 Z", fill: sharkCols.bellyShadow },
    { d: "M90 75 L120 15 L130 65 Z", fill: sharkCols.light }, // Dorsal
    { d: "M120 15 L130 65 L135 60 Z", fill: sharkCols.darker },
    { d: "M90 75 L130 65 L125 75 Z", fill: sharkCols.base },
    { d: "M160 75 L195 25 L180 85 Z", fill: sharkCols.base }, // Tail
    { d: "M195 25 L180 85 L185 80 Z", fill: sharkCols.light },
    { d: "M160 75 L180 85 L170 80 Z", fill: sharkCols.base },
    { d: "M160 100 L190 135 L175 105 Z", fill: sharkCols.dark },
    { d: "M80 105 L40 160 L95 125 Z", fill: sharkCols.base }, // Pecs
    { d: "M40 160 L95 125 L90 130 Z", fill: sharkCols.darker },
    { d: "M80 105 L95 125 L100 115 Z", fill: sharkCols.dark },
];
while (sharkPolys.length < 100) sharkPolys.push(hide);

// --- FLAT ---
const flatPolys = [];
const SIZE = 20;

for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
        const x0 = x * SIZE;
        const y0 = y * SIZE;

        flatPolys.push({
            d: `
              M ${x0} ${y0}
              L ${x0 + SIZE} ${y0}
              L ${x0 + SIZE} ${y0 + SIZE}
              L ${x0} ${y0 + SIZE}
              Z
            `,
            fill: flatCols[(x + y) % flatCols.length],
        });
    }
}

// --- EXPORT ---
export const shapes = [
    butterflyPolys,
    flatPolys,
    birdPolys,
    flatPolys,
    sharkPolys,
    flatPolys,
    swanPolys,
    flatPolys,
];

export const shapeThemes = [
    {
        name: "Butterfly",
        bg: "from-rose-200 via-orange-100 to-white",
        accent: "text-rose-600",
    },
    {
        name: "Fold",
        bg: "from-gray-200 via-white to-white",
        accent: "text-gray-400",
    },
    {
        name: "Bird",
        bg: "from-fuchsia-200 via-pink-100 to-white",
        accent: "text-fuchsia-600",
    },
    {
        name: "Fold",
        bg: "from-gray-200 via-white to-white",
        accent: "text-gray-400",
    },
    {
        name: "Shark",
        bg: "from-blue-200 via-sky-100 to-white",
        accent: "text-blue-600",
    },
    {
        name: "Fold",
        bg: "from-gray-200 via-white to-white",
        accent: "text-gray-400",
    },
    {
        name: "Swan",
        bg: "from-violet-200 via-purple-100 to-white",
        accent: "text-violet-600",
    },
    {
        name: "Fold",
        bg: "from-gray-200 via-white to-white",
        accent: "text-gray-400",
    },
];
