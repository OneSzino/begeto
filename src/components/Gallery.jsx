import { useState, useEffect } from "react";
import { galleryData } from "../data/galleryData";
import "./Gallery.css";
import { useRef } from "react";


export default function Gallery() {
  // index 0–21 = images
  // index 22 = Christmas page
  const [currentIndex, setCurrentIndex] = useState(0);

  const imageCount = galleryData.length;
  const isChristmasPage = currentIndex === imageCount;

  const next = () => {
    setCurrentIndex((i) => (i + 1) % (imageCount + 1));
  };

  const prev = () => {
    setCurrentIndex((i) =>
      i === 0 ? imageCount : i - 1
    );
  };

  const touchStartX = useRef(null);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;

    const deltaX = e.changedTouches[0].clientX - touchStartX.current;

    if (deltaX > 50) prev();
    if (deltaX < -50) next();

    touchStartX.current = null;
  };


  // Keyboard support
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="gallery-container">
      <div
        className="image-wrapper"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {isChristmasPage ? (
          <ChristmasPage />
        ) : (
          <img
            src={galleryData[currentIndex].src}
            alt={galleryData[currentIndex].title}
            className="gallery-image"
          />
        )}
      </div>

      <div className="controls">
        <button onClick={prev}>⬅ Előző</button>

        <span className="counter">
          {isChristmasPage
            ? "🎄"
            : `${currentIndex + 1} / ${imageCount}`}
        </span>

        <button onClick={next}>Következő ➡</button>
      </div>
    </div>
  );
}
function ChristmasPage() {
  const flakes = Array.from({ length: 60 });

  return (
    <div className="christmas-container">
      <div className="snow-layer">
        {flakes.map((_, i) => {
          const style = {
            left: `${Math.random() * 100}%`,
            animationDuration: `${15 + Math.random() * 15}s`,
            animationDelay: `${-Math.random() * 20}s`,
            "--drift": `${Math.random() * 60 - 30}px`,
            width: `${3 + Math.random() * 6}px`,
            height: `${3 + Math.random() * 6}px`,
            opacity: 0.4 + Math.random() * 0.6
          };

          return <span key={i} className="snowflake" style={style} />;
        })}
      </div>

      <h1 className="christmas-text">
        Boldog Karácsonyt<br />Sanyipapa!
      </h1>
    </div>
  );
}

