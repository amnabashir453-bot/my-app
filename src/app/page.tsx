"use client";

import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      {/* Profile Card */}
      <div className="bg-white shadow-xl rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6 md:gap-10">
        {/* Profile Picture */}
        <div className="flex-shrink-0">
          <Image
            src="/profile.jpg.jpg" // Replace with your picture path in /public folder
            alt="Amna"
            width={150}
            height={150}
            className="rounded-full shadow-lg"
          />
        </div>

        {/* Name & Info */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Amna
          </h1>
          <p className="text-lg text-gray-500 mt-2">
            Web Developer & Designer
          </p>
          <p className="text-gray-600 mt-4 max-w-md">
            Hi! I’m Amna, passionate about building beautiful and functional web applications using Next.js, Tailwind CSS, and React.
          </p>
        </div>
      </div>
    </div>
  );
}