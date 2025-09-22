"use client";
import Image from "next/image";


const HomePage = () => {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      
      <img
        src="live.jpg"
        alt="Live Concert"
        
        className="object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black/60 -z-10"></div>

      
      <h1 className="text-6xl font-extrabold text-pink-500 drop-shadow-lg mb-4">
        Feel the Music 🎶
      </h1>
      <p className="text-lg text-gray-200 max-w-xl mb-6">
        Join the biggest concerts and live music events around the world.
      </p>
      <button className="px-6 py-3 bg-pink-500 text-black font-semibold rounded-full shadow hover:bg-pink-400 transition">
        Get Tickets
      </button>
    </main>
  );
};

export default HomePage;
