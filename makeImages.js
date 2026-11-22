const fs = require("fs");
const path = require("path");

// Each product gets a royal blue card with a gold label
const items = [
    { file: "headphones", title: "Headphones", icon: "🎧" },
    { file: "smartwatch", title: "Smart Watch", icon: "⌚" },
    { file: "powerbank", title: "Power Bank", icon: "🔋" },
    { file: "tshirt", title: "T-Shirt", icon: "👕" },
    { file: "shoes", title: "Running Shoes", icon: "👟" },
    { file: "cookware", title: "Cookware Set", icon: "🍳" },
    { file: "kettle", title: "Electric Kettle", icon: "☕" },
    { file: "atomichabits", title: "Atomic Habits", icon: "📘" },
    { file: "alchemist", title: "The Alchemist", icon: "📖" },
    { file: "yogamat", title: "Yoga Mat", icon: "🧘" },
    { file: "cricketbat", title: "Cricket Bat", icon: "🏏" },
    { file: "dumbbell", title: "Dumbbell Set", icon: "🏋️" },
];

const folder = path.join(__dirname, "public", "images");
fs.mkdirSync(folder, { recursive: true });

items.forEach((item) => {
    const svg =
        '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#172554"/><stop offset="1" stop-color="#3b5bdb"/>' +
        "</linearGradient></defs>" +
        '<rect width="400" height="400" fill="url(#g)"/>' +
        '<circle cx="200" cy="165" r="95" fill="#ffffff" fill-opacity="0.12"/>' +
        '<text x="200" y="200" font-size="110" text-anchor="middle">' + item.icon + "</text>" +
        '<rect x="60" y="305" width="280" height="46" rx="23" fill="#d4a017"/>' +
        '<text x="200" y="336" font-size="22" font-family="Arial, sans-serif" font-weight="bold" fill="#172554" text-anchor="middle">' +
        item.title + "</text></svg>";

    fs.writeFileSync(path.join(folder, item.file + ".svg"), svg);
});

console.log("12 images created in public/images");