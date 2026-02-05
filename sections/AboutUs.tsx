import HighlightOnScroll from "@/components/HighlightOnScroll";
import React from "react";

const AboutUs = () => {
  return (
    <section id="about-us">
      <div className=" h-screen flex flex-col justify-center items-center px-4 md:px-16 text-white gap-5">
        <div className="flex justify-start w-full ">
          <h1 className="text-6xl lg:text-8xl text-white w-full md:w-[50%]">
            About Us
          </h1>
        </div>
        <div className="flex justify-between ">
          <div></div>
          <div className="w-full lg:w-[60%]">
            <HighlightOnScroll
              paragraph="At White Wine Studios, we specialize in creating visually stunning and compelling content for film, TV, commercials, and digital media. Our talented team of creatives and technical experts work closely with clients to bring their ideas to life with precision and flair. We pride ourselves on delivering high-quality, impactful productions that tell your story in the most engaging way possible."
              defaultColor="#9f9595"
              revealColor="#FFF"
              width="100%"
              end="bottom 40%"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
