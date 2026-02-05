"use client";
import gsap, { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import React, { useEffect } from "react";
gsap.registerPlugin(ScrollTrigger);

export const StudioPartners = () => {
  useEffect(() => {
    // Select the image elements and apply GSAP animation
    gsap.fromTo(
      ".studio-image",
      {
        opacity: 0,
        scale: 0.5, // Start from small size
      },
      {
        opacity: 1,
        scale: 1, // End at normal size
        duration: 1,
        stagger: 0.3,
        scrollTrigger: {
          trigger: ".studio-image", // Trigger when the image comes into view
          start: "top 80%", // Trigger when the top of the image is 80% from the top of the viewport
          end: "top 20%", // End the animation when the top of the image is 20% from the top of the viewport
          scrub: true, // Smooth scrolling effect
        },
      }
    );
  }, []);

  return (
    <div className="flex flex-col items-center py-12 h-full md:h-[80vh] gap-20 px-4 md:px-16 ">
      <h1 className="text-6xl lg:text-8xl">Studio Partners</h1>
      <div className="flex flex-col gap-2.5 md:flex-row justify-center items-center">
        <div className="w-[50%] md:w-[20%] lg:w-[25%]">
          <Image
            src={"/image/studio-partner/massive-music-studio.png"}
            alt="Massive Music Studio Logo"
            width={800}
            height={800}
            className="w-full h-full object-contain studio-image"
          />
        </div>
        <div className="w-[50%] md:w-[20%] lg:w-[25%]">
          <Image
            src={"/image/studio-partner/Rehearse-Music.png"}
            alt="Rehearse Music Logo"
            width={800}
            height={800}
            className="w-full h-full  object-contain studio-image"
          />
        </div>
      </div>
    </div>
  );
};
