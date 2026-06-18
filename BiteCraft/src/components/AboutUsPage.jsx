import React from "react";
import imgs from "../imageJS/aboutus.js"

const AboutUsPage = () => {
  return (
    <section className="about-page">
      <div className="about-hero">
        <div className="about-hero-text">
          <p className="about-kicker">About BiteCraft</p>
          <h1 className="about-title">Built for food lovers.</h1>
          <p className="about-subtitle">
            At BiteCraft, we believe food is more than just something you eat —
            it’s an experience. Our mission is to help you discover what’s in
            your food, explore new flavors, and make smarter, more enjoyable
            choices every day.
          </p>
          <p className="about-subtitle">
            Whether you're curious about ingredients or just looking for your
            next favorite meal, BiteCraft is here to guide you — one bite at a
            time.
          </p>
        </div>

        <div className="about-hero-image-wrap">
          <img
            src={imgs.teams}
            alt="Cooking in the kitchen"
            className="about-hero-image"
          />
        </div>
      </div>

      <div className="about-points">
        <div className="about-point">
          <h2>Discover meals</h2>
          <p>Find recipes and meal ideas that fit your cravings.</p>
           <img
            src={imgs.ing}
            alt="ingredient"
            className="about-hero-image"
          />
        </div>

        <div className="about-point">
          <h2>Pair with drinks</h2>
          <p>Match meals with drinks that make every dish better.</p>

           <img
            src={imgs.drinks}
            alt="drinks"
            className="about-hero-image"
          />
        </div>

        <div className="about-point">
          <h2>Enjoy the experience</h2>
          <p>Use a clean, modern app designed for food lovers.</p>
            <img
            src={imgs.phone}
            alt="drinks"
            className="about-hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUsPage;