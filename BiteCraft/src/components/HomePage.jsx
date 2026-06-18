import React, { useState, useEffect } from "react";
import Images from "../imageJS/image";


const images = [Images.bitecraft1,Images.teambite, Images.foodImg, Images.inside, Images.bitecraft2];

const Home = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="home-hero-section">
      <div className="home-hero-inner">
        <div className="home-hero-text">
          <p className="home-kicker">Fresh meals. Great drinks.</p>
          <h1 className="home-title">
            Welcome to <span className="home-brand">BiteCraft</span>
          </h1>
          <p className="home-subtitle">
            Where every bite is crafted with love. Discover our delicious menu and
            savor the flavor. From fresh ingredients to bold, unforgettable tastes,
            we turn every meal into a moment worth enjoying.
          </p>
        </div>

        <div className="carousel-wrapper">
          <div
            className="slider-track"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {images.map((img, index) => (
              <div key={index} className="slider-slide">
                <img
                  src={img}
                  alt={`slide-${index}`}
                  className="slider-image"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;