"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import Image from "next/image";
import React from "react";

const HeroMobile = () => {
  useGSAP(() => {
    gsap.to(".disc", {
      rotate: 360,
      duration: 20,
      repeat: -1,
      ease: "linear",
    });
  });
  return (
    <section className="px-4 bg-red-50">
      <div className="h-screen ">
        <div className="w-full  py-64 flex items-center justify-center">
          <Image src="/logo.png" alt="Facebook" width={850} height={1000} />
        </div>
        <div className="overflow-hidden flex items-center justify-center">
          <Image
            src="/disk.png"
            width={500}
            height={500}
            alt="Picture of the author"
            className="disc"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroMobile;
