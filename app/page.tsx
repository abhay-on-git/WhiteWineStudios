import { BigText } from "@/sections/BigText";
import Hero from "@/sections/Hero";
import { Services } from "@/sections/Services";
import { Event } from "@/sections/Event";
import AboutUs from "@/sections/AboutUs";
import OurFounder from "@/sections/OurFounder";
import Footer from "@/sections/Footer";
import { ArtistGalleryV2 } from "@/sections/ArtistGalleryV2";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main className="w-full overflow-hidden bg-[#f2f0fc]">
        <Hero />
        <ArtistGalleryV2 />
        <div className="bg-[#1D231E]">
          <BigText />
          <Event />
        </div>
        <div className="bg-black">
          <AboutUs />
          <OurFounder />
        </div>
        <Services />
        <Footer />
      </main>
    </>
  );
}
