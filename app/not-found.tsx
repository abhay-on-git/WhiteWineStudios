// pages/404.tsx
"use client"
import React, { useEffect } from "react";
import { Geist_Mono } from "next/font/google";
import gsap from "gsap";
import Link from "next/link";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const NotFound = () => {

  useEffect(() => {
    // GSAP animations for the 404 page elements
    gsap.fromTo(
      ".heading",
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );

    gsap.fromTo(
      ".message",
      { opacity: 0, x: -100 },
      { opacity: 1, x: 0, duration: 1, delay: 0.5, ease: "power2.out" }
    );

    gsap.fromTo(
      ".button",
      { opacity: 0, scale: 0.5 },
      { opacity: 1, scale: 1, duration: 0.8, delay: 1, ease: "back.out(1.7)" }
    );
  }, []);

  return (
    <div
      className={`${geistMono.variable} w-full h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white`}
    >
      <div className="text-center">
        <h1 className="heading text-8xl font-bold">404</h1>
        <p className="message mt-4 text-2xl">
          Oops! The page you're looking for doesn't exist.
        </p>
        <Link href={'/'}>
        <button
          className="button mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg transform transition-all"
        >
          Go Home
        </button></Link>
      </div>
    </div>
  );
};

export default NotFound;
