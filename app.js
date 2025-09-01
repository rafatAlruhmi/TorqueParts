// --- Demo data (you can load from your backend later) ---
const PRODUCTS = [
    { id: 1, name: "Ceramic Brake Pads", brand: "Brembo", category: "brakes", price: 79.99, img: placeholder('#b91c1c') },
    { id: 2, name: "Oil Filter – Premium", brand: "Bosch", category: "engine", price: 12.49, img: placeholder('#0ea5e9') },
    { id: 3, name: "Spark Plug Iridium", brand: "NGK", category: "engine", price: 9.99, img: placeholder('#d97706') },
    { id: 4, name: "LED Headlight H11", brand: "Philips", category: "lighting", price: 39.90, img: placeholder('#22c55e') },
    { id: 5, name: "Air Filter Performance", brand: "K&N", category: "engine", price: 54.00, img: placeholder('#7c3aed') },
    { id: 6, name: "Shock Absorber (Front)", brand: "KYB", category: "suspension", price: 129.00, img: placeholder('#2563eb') },
    { id: 7, name: "All-Weather Floor Mats", brand: "WeatherTech", category: "accessories", price: 89.00, img: placeholder('#475569') },
    { id: 8, name: "Brake Rotors (Pair)", brand: "Power Stop", category: "brakes", price: 149.99, img: placeholder('#16a34a') },
];


// --- State ---
const state = {
    products: PRODUCTS,
    cart: load('cart', []),
    filters: { q: '', category: 'all' }
};


// --- Helpers ---
function $(sel, root = document) { return root.querySelector(sel); }
function $all(sel, root = document) { return [...root.querySelectorAll(sel)]; }
function format(n) { return `$${n.toFixed(2)}`; }
function save(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
function load(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }
function placeholder(color = "#334155") { // base64 SVG square
    const svg = encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='${color}'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Inter,Arial' font-size='28' fill='white'>Car Part</text></svg>`);
    return `data:image/svg+xml,${svg}`;
}


// --- Rendering ---
function renderProducts() {
    const wrap = $('#products');
    const { q, category } = state.filters;
    const list = state.products.filter(p =>
        (category === 'all' || p.category === category) &&
        (q === '' || (p.name + ' ' + p.brand).toLowerCase().includes(q))
    );
}


wrap.innerHTM