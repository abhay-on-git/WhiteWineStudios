"use client";
import HighlightOnScroll from "@/components/HighlightOnScroll";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import React, { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const OurFounder = () => {
  const divref = useRef<HTMLDivElement | null>(null);
  const imgDivRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (divref.current) {
      gsap.fromTo(
        divref.current,
        { x: 200, opacity: 0.5 },
        {
          x: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: divref.current,
            start: "top 100%",
            end: "bottom 70%",
            scrub: true,
            markers: false,
          },
        }
      );
    }

    if (imgDivRef.current) {
      gsap.fromTo(
        imgDivRef.current,
        { x: 200, opacity: 0.5 },
        {
          x: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: imgDivRef.current,
            start: "top 90%",
            end: "bottom 70%",
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <>
      <section
        id="our-founder"
        className="px-4 md:px-16 container mx-auto md:mx-0 md:min-h-screen w-full"
      >
        <div className="flex flex-col justify-center gap-8 text-white">
          <h1 className="text-left text-6xl lg:text-8xl pb-6 ">Our founders</h1>
          <hr className="border-gray-200" />
          <div className="h-full w-full py-12">
            <div className="w-full flex flex-col md:flex-row gap-4 max-md:flex-wrap">
              <div className="flex gap-4 lg:w-1/2 max-sm:flex-wrap">
              <div className="relative cursor-pointer w-full flex items-center justify-center h-[30rem] rounded-md overflow-hidden group">
                {/* Image */}
                <Image
                  src="/yash.JPG"
                  alt="founder"
                  width={400}
                  height={400}
                  className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-125"
                />

                {/* Hover Content */}
                <div className="absolute bottom-0 backdrop-blur-sm left-0 w-full bg-black bg-opacity-70 text-white p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
                  <h2 className="text-lg font-bold">Founder : Yash Singh</h2>
                  <p className="text-sm">White Wine Studios</p>
                </div>
              </div>
              <div className="relative cursor-pointer w-full flex items-center justify-center h-[30rem] rounded-md overflow-hidden group">
                {/* Image */}
                <Image
                  src="/vishal.jpeg"
                  alt="founder"
                  width={400}
                  height={400}
                  className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-125"
                />

                {/* Hover Content */}
                <div className="absolute bottom-0 backdrop-blur-sm left-0 w-full bg-black bg-opacity-70 text-white p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
                  <h2 className="text-lg font-bold">
                    Co-Founder : Vishal Sharma
                  </h2>
                  <p className="text-sm">White Wine Studios</p>
                </div>
              </div>
              </div>
              <div className="flex lg:w-1/2 gap-4 max-sm:flex-wrap">
              <div className="relative cursor-pointer w-full flex items-center justify-center h-[30rem] rounded-md overflow-hidden group">
                {/* Image */}
                <Image
                  src="/shweta.png"
                  alt="founder"
                  width={400}
                  height={400}
                  className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-125"
                />

                {/* Hover Content */}
                <div className="absolute bottom-0 backdrop-blur-sm left-0 w-full bg-black bg-opacity-70 text-white p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
                  <h2 className="text-lg font-bold">
                    Advisory Director : Shweta Patel
                  </h2>
                  <p className="text-sm">White Wine Studios</p>
                </div>
              </div>
              <div
                ref={divref}
                className="bg-[#003366] text-white w-full rounded-md overflow-hidden flex flex-col justify-center px-8 py-16 md:p-5"
              >
                <div>
                  <p
                    className="text-4xl lg:text-9xl"
                    style={{ lineHeight: 0.25 }}
                  >
                    “
                  </p>
                </div>
                <HighlightOnScroll
                  paragraph="As founders, we don’t just capture moments; we bring visions to life, turning the ordinary into unforgettable and the extraordinary into timeless."
                  defaultColor="#9f9595"
                  revealColor="#FFF"
                  width={"100%"}
                  start="top 80%"
                  end="bottom 50%"
                />
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-gradient-to-b from-[#000] via-[#0000002d] to-[#f2f0fc] h-[10vmax]"></div>
    </>
  );
};

export default OurFounder;
