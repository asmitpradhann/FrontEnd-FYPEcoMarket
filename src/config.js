// Backend API address. Set VITE_API_URL in .env.local (e.g. http://localhost:8000) to use a local backend;
// otherwise the hosted backend is used.
const API_BASE_URL = (import.meta.env.VITE_API_URL || "https://ecomarket-backend-qlac.onrender.com").replace(/\/$/, "");

export default API_BASE_URL;
