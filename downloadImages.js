const fs = require("fs");
const path = require("path");
const data = require("./seed/productData");

const slug = (name) =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const folder = path.join(__dirname, "public", "images");
fs.mkdirSync(folder, { recursive: true });

const headers = { "User-Agent": "ShopsphereStudentProject/1.0 (MCA project)" };

// keyword -> Wikipedia article title
const topics = {
    "headphones": "Headphones",
    "speaker": "Loudspeaker",
    "smartwatch": "Smartwatch",
    "powerbank": "Power bank",
    "earbuds": "Earbuds",
    "laptop": "Laptop",
    "computer-mouse": "Computer mouse",
    "keyboard": "Computer keyboard",
    "webcam": "Webcam",
    "camera": "Digital camera",
    "smartphone": "Smartphone",
    "iphone": "IPhone",
    "mobile-phone": "Mobile phone",
    "charger": "Battery charger",
    "phone-case": "Mobile phone accessories",
    "phone-screen": "Screen protector",
    "usb-cable": "USB-C",
    "tripod": "Tripod",
    "phone-holder": "Mobile phone accessories",
    "earphones": "Headphones",
    "tshirt": "T-shirt",
    "kurti": "Kurta",
    "jeans": "Jeans",
    "shirt": "Dress shirt",
    "backpack": "Backpack",
    "handbag": "Handbag",
    "saree": "Sari",
    "hoodie": "Hoodie",
    "wristwatch": "Watch",
    "sunglasses": "Sunglasses",
    "running-shoes": "Running shoe",
    "sneakers": "Sneakers",
    "sandals": "Sandal",
    "leather-shoes": "Oxford shoe",
    "flip-flops": "Flip-flops",
    "high-heels": "High-heeled shoe",
    "sport-shoes": "Athletic shoe",
    "canvas-shoes": "Plimsoll shoe",
    "boots": "Boot",
    "school-shoes": "Dress shoe",
    "cookware": "Cookware and bakeware",
    "kettle": "Electric kettle",
    "blender": "Blender",
    "pressure-cooker": "Pressure cooking",
    "dinnerware": "Tableware",
    "air-fryer": "Air fryer",
    "bedsheet": "Bed sheet",
    "wall-clock": "Clock",
    "water-bottle": "Water bottle",
    "kitchen-knife": "Kitchen knife",
    "desk": "Desk",
    "office-chair": "Office chair",
    "sofa": "Couch",
    "bed": "Bed",
    "bookshelf": "Bookcase",
    "dining-table": "Table (furniture)",
    "wardrobe": "Wardrobe",
    "coffee-table": "Coffee table",
    "tv-stand": "Television stand",
    "shoe-rack": "Shoe rack",
    "book": "Book",
    "novel": "Novel",
    "books": "Book",
    "reading": "Reading",
    "library": "Library",
    "bookstore": "Bookselling",
    "notebook": "Notebook",
    "study": "Study",
    "startup": "Startup company",
    "cricket-bat": "Cricket bat",
    "yoga-mat": "Yoga mat",
    "dumbbell": "Dumbbell",
    "football": "Association football",
    "badminton": "Badminton",
    "jump-rope": "Jump rope",
    "bicycle-helmet": "Bicycle helmet",
    "gym-gloves": "Weightlifting glove",
    "basketball": "Basketball",
    "tennis-racket": "Racket (sports equipment)",
    "face-wash": "Facial cleanser",
    "skincare": "Moisturizer",
    "hair-dryer": "Hair dryer",
    "perfume": "Perfume",
    "lipstick": "Lipstick",
    "trimmer": "Hair clipper",
    "sunscreen": "Sunscreen",
    "shampoo": "Shampoo",
    "makeup-brushes": "Makeup brush",
    "nail-polish": "Nail polish",
    "lego": "Lego",
    "rc-car": "Radio-controlled car",
    "board-game": "Board game",
    "teddy-bear": "Teddy bear",
    "puzzle": "Jigsaw puzzle",
    "dollhouse": "Dollhouse",
    "chess": "Chess",
    "toy-train": "Toy train",
    "crayons": "Crayon",
    "water-gun": "Water gun",
};
// Main photo of a Wikipedia article, 600px wide
const findPhoto = async (title) => {
    const url =
        "https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1" +
        "&prop=pageimages&piprop=thumbnail&pithumbsize=600&titles=" +
        encodeURIComponent(title);
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
    const text = await res.text();
    let json;
    try {
        json = JSON.parse(text);
    } catch (e) {
        throw new Error("rate limited, try again later");
    }
    const page = Object.values(json.query?.pages || {})[0];
    return page?.thumbnail?.source || null;
};

const run = async () => {
    let ok = 0;
    let failed = 0;

    for (const group of data) {
        for (const [name, , keyword] of group.items) {
            const file = path.join(folder, slug(name) + ".jpg");

            // Skip photos that are already downloaded
            if (fs.existsSync(file) && fs.statSync(file).size > 5000) continue;

            const title = topics[keyword] || keyword.replace(/-/g, " ");

            try {
                const photoUrl = await findPhoto(title);
                if (!photoUrl) throw new Error("no photo");

                const img = await fetch(photoUrl, {
                    headers,
                    signal: AbortSignal.timeout(20000),
                });
                if (!img.ok) throw new Error("download failed");

                fs.writeFileSync(file, Buffer.from(await img.arrayBuffer()));
                ok++;
                console.log("Downloaded: " + name + "  <- " + title);
            } catch (e) {
                failed++;
                console.log("Skipped: " + name + " - " + e.message);
            }

            // Slow pace so Wikipedia does not block us
            await new Promise((r) => setTimeout(r, 2500));
        }
    }

    console.log("Done. Downloaded " + ok + ", skipped " + failed);
};

run();