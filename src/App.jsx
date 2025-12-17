import { useState } from "react";

function App() {
  const [likes, setLikes] = useState(0);

  return (
    // 1. CONTAINER UTAMA:
    // min-h-screen: Tinggi minimal setinggi layar monitor
    // bg-gray-900: Latar belakang abu-abu sangat gelap
    // text-white: Semua teks putih
    // flex flex-col items-center justify-center: Jurus sakti membuat konten rata tengah
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      {/* 2. BAGIAN HERO */}
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">Halo, saya Eirey Novois</h1>

        <p className="text-xl text-gray-400 mb-8">Frontend Developer in Progress 🚀 | Membangun masa depan dengan React & Tailwind.</p>

        {/* 3. TOMBOL INTERAKTIF */}
        <div className="flex gap-4 justify-center mb-12">
          {/* Tombol Likes (Merah & Bulat) */}
          <button onClick={() => setLikes(likes + 1)} className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105 active:scale-95">
            ❤️ {likes} Likes
          </button>

          {/* Tombol Hire Me (Outline Biru) */}
          <button onClick={() => alert("Email saya: eirey@example.com")} className="border-2 border-blue-500 text-blue-400 font-bold py-3 px-8 rounded-full hover:bg-blue-500 hover:text-white transition">
            Hire Me!
          </button>
        </div>
      </div>

      {/* 4. BAGIAN SKILL (GRID) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {/* Kartu 1 */}
        <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition cursor-pointer border border-gray-700">
          <h3 className="text-xl font-bold text-blue-400 mb-2">⚛️ React JS</h3>
          <p className="text-gray-400">Komponen, Hooks, & State Management.</p>
        </div>

        {/* Kartu 2 */}
        <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition cursor-pointer border border-gray-700">
          <h3 className="text-xl font-bold text-teal-400 mb-2">🎨 Tailwind</h3>
          <p className="text-gray-400">Utility-first CSS framework super cepat.</p>
        </div>

        {/* Kartu 3 */}
        <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition cursor-pointer border border-gray-700">
          <h3 className="text-xl font-bold text-red-400 mb-2">🔥 Laravel</h3>
          <p className="text-gray-400">Pengalaman Backend yang solid.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
