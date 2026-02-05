import Image from "next/image";
import React from "react";

export const Grid = () => {
  const imageUrls = [
    "https://whitewinestudios.com/wp-content/uploads/2020/10/diptiiii-1.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/Shreya-k-4.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/Aish-Yash-Edit-1000x1250.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/Charvi-3-1-1000x1223.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/Vikas-Rana.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/3_Lakshya-Bhatnagar.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/11_dead-Exaltation.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/4_Imcha-Imchen.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/9_Aditya-Oke.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/10_Tavish.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/ShreyaJain.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/5_Pallak-Ranka.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/FB_IMG_1603027962367-1000x1778.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/Prernaaa-1000x1500.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/Mrunal-1000x1255.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/FB_IMG_1603027958188-1000x1778.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/Namrata-1000x1250.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/FB_IMG_1603027909899-1000x1688.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/6_Mradul-Singhal.jpg",
    "https://whitewinestudios.com/wp-content/uploads/2020/10/12_Schwa.jpg",
  ];

  const hardcodedPositions = [
    { row: 1, col: 1 },
    { row: 3, col: 2 },
    { row: 5, col: 4 },
    { row: 2, col: 7 },
    { row: 6, col: 3 },
    { row: 8, col: 6 },
    { row: 9, col: 1 },
    { row: 10, col: 5 },
    { row: 12, col: 2 },
    { row: 13, col: 8 },
    { row: 15, col: 4 },
    { row: 16, col: 7 },
    { row: 4, col: 3 },
    { row: 7, col: 2 },
    { row: 14, col: 6 },
    { row: 11, col: 5 },
    { row: 3, col: 8 },
    { row: 5, col: 6 },
    { row: 2, col: 4 },
    { row: 9, col: 3 },
  ];

  // const hardcodedPositions = [
  //   { row: 1, col: 1 },
  //   { row: 3, col: 2 },
  //   { row: 5, col: 4 },
  //   { row: 2, col: 7 },
  //   { row: 6, col: 3 },
  //   { row: 8, col: 6 },
  //   { row: 9, col: 1 },
  //   { row: 10, col: 5 },
  //   { row: 12, col: 2 },
  //   { row: 13, col: 8 },
  //   { row: 15, col: 4 },
  //   { row: 16, col: 7 },
  //   { row: 4, col: 3 },
  //   { row: 7, col: 2 },
  //   { row: 14, col: 6 },
  //   { row: 11, col: 5 },
  //   { row: 3, col: 8 },
  //   { row: 5, col: 6 },
  //   { row: 2, col: 4 },
  //   { row: 9, col: 3 },
  // ];
  return (
    <div className="w-full ">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 bg-background">
        {imageUrls.map((imageUrl, index) => {
          const { row, col } =
            hardcodedPositions[index % hardcodedPositions.length]; // Handle more images than positions

          return (
            <div
              key={index}
              style={{
                gridRowStart: row,
                gridColumnStart: col,
              }}
              className="elem w-full h-40 sm:h-48 lg:h-80 lg:w-56"
            >
              <Image
                src={imageUrl}
                alt={`Image ${index + 1}`}
                width={500}
                height={500}
                className="img w-full h-full object-cover rounded-sm"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
