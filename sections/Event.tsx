import { VideoContainer } from "@/components/VideoContainer";
import React from "react";

export const Event: React.FC = () => {
  return (
    <div className="w-full h-screen p-5 lg:py-8 lg:px-40 bg-black">
      <VideoContainer src="https://www.youtube.com/watch?v=fJK3cIuxRz8" />
    </div>
  );
};
