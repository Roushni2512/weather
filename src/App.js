import React, { useState, useEffect } from "react";
import CurrentLocation from "./currentLocation";
import "./App.css";

function App() {
  const [backgroundIndex, setBackgroundIndex] = useState(0);
  const [validImages, setValidImages] = useState([]);

  // Array of online background images
  const backgroundImages = [
    "https://images.unsplash.com/photo-1501466044931-a6efefa0aedd?w=1200&h=900&fit=crop", // ocean sunset
    "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=1200&h=900&fit=crop", // mountains
    "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1200&h=900&fit=crop", // clouds
    "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200&h=900&fit=crop", // lightning
    "https://images.unsplash.com/photo-1534274988757-a28bf1ad0e1f?w=1200&h=900&fit=crop", // beach
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=900&fit=crop", // mountain peak
    "https://images.unsplash.com/photo-1532274040911-5f82f5b51c7d?w=1200&h=900&fit=crop", // sunset sky
  ];

  // Validate and preload images
  useEffect(() => {
    let loadedImages = [];
    let loadedCount = 0;

    backgroundImages.forEach((img) => {
      const preloadImg = new Image();
      preloadImg.onload = () => {
        loadedImages.push(img);
        loadedCount++;
        if (loadedCount === backgroundImages.length) {
          if (loadedImages.length > 0) {
            setValidImages(loadedImages);
            console.log(`Loaded ${loadedImages.length}/${backgroundImages.length} images successfully`);
          }
        }
      };
      preloadImg.onerror = () => {
        console.warn(`Failed to load image: ${img}`);
        loadedCount++;
        if (loadedCount === backgroundImages.length) {
          if (loadedImages.length > 0) {
            setValidImages(loadedImages);
            console.log(`Loaded ${loadedImages.length}/${backgroundImages.length} images successfully`);
          }
        }
      };
      preloadImg.src = img;
    });
  }, []);

  // Change background every 10 seconds (only if we have valid images)
  useEffect(() => {
    if (validImages.length === 0) return;

    const interval = setInterval(() => {
      setBackgroundIndex((prevIndex) => (prevIndex + 1) % validImages.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [validImages]);

  // Apply background image
  useEffect(() => {
    if (validImages.length > 0) {
      const bgElement = document.getElementById("background-slideshow");
      if (bgElement) {
        bgElement.style.backgroundImage = `url("${validImages[backgroundIndex]}")`;
      }
    }
  }, [backgroundIndex, validImages]);

  return (
    <React.Fragment>
      <div id="background-slideshow" className="background-slideshow"></div>
      <div className="container">
        <CurrentLocation />
      </div>
    </React.Fragment>
  );
}

export default App;
