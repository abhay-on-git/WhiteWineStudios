import React, { useState, useEffect, useRef } from "react";

interface MusicBtnProps {
  onChange?: (checked: boolean) => void;
}

export const MusicBtn: React.FC<MusicBtnProps> = () => {
  const [music, setMusic] = useState(false); // Start with music off
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const musicButtonRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Only run this code in the browser
    if (typeof window !== "undefined") {
      const newAudio = new Audio("/music/softViolin.mp3");
      newAudio.loop = true; // Set audio to loop
      newAudio.muted = true; // Start muted to bypass autoplay restrictions
      setAudio(newAudio);
    }
  }, []);

  useEffect(() => {
    if (audio) {
      const playAudio = async () => {
        try {
          console.log("Attempting to play audio...");
          audio.muted = false; // Unmute before playing
          await audio.play();
          console.log("Audio playing successfully.");
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
          console.warn("Autoplay blocked. User interaction required.");
        }
      };

      if (music) {
        playAudio();
      } else {
        audio.pause(); // Pause audio when music is off
        audio.currentTime = 0; // Reset to the start
      }

      // Cleanup on unmount
      return () => {
        audio.pause();
        audio.currentTime = 0; // Reset to the start
      };
    }
  }, [audio, music]);

  const handleMusic = () => {
    if (audio) {
      setMusic(!music); // Toggle the music state (on/off)
    }
  };

  return (
    <div
      ref={musicButtonRef}
      onClick={() => handleMusic()}
      className="w-12 h-12 cursor-pointer flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-full shadow-lg transform transition-all duration-300 hover:scale-110 hover:shadow-2xl"
    >
      <div className="w-full h-full relative">
        <div
          className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
            music ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
        >
          {/* Music on SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-8 h-8"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
            <path d="M13 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
            <path d="M9 17v-13h10v13" />
            <path d="M9 8h10" />
          </svg>
        </div>
        <div
          className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
            !music ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
        >
          {/* Music off SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-8 h-8"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M6 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
            <path d="M14.42 14.45a3 3 0 1 0 4.138 4.119" />
            <path d="M9 17v-8m0 -4v-1h10v11" />
            <path d="M12 8h7" />
            <path d="M3 3l18 18" />
          </svg>
        </div>
      </div>
    </div>
  );
};
