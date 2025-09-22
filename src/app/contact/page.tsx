"use client";
import Image from "next/image";
import React from "react";

const ContactPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1518972559570-7cc1309f3229"
          alt="Contact Music"
          width={800}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4 text-pink-400">Contact Us</h1>
        <p className="text-lg text-gray-300 mb-4">
          Want to perform or attend a show? Contact us for more details.
        </p>
        <button className="px-6 py-3 bg-pink-500 text-black font-semibold rounded-full shadow hover:bg-pink-400 transition">
          Reach Out
        </button>
      </div>
    </section>
  );
};

export default ContactPage;
