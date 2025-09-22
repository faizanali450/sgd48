"use client";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4"
          alt="About Music"
          width={800}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4 text-pink-400">About Us</h1>
        <p className="text-lg text-gray-300">
          We bring music lovers and artists together through concerts, festivals, and live shows worldwide.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
