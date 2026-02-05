import React from "react";

interface VideoContainerProps {
  src: string; // Expecting a YouTube video URL
}

export const VideoContainer: React.FC<VideoContainerProps> = ({ src }) => {
  const embedUrl = src.replace("watch?v=", "embed/");

  return (
    <div className="h-full w-full rounded-2xl overflow-hidden">
      <iframe
        src={embedUrl}
        allowFullScreen
        className="w-full h-full"
      ></iframe>
    </div>
  );
};
