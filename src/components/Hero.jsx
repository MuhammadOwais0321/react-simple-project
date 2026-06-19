import React from "react";

const Hero = () => {
  return (
    <main className="hero conatiner">
      <section className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.</p>
        <div className="hero-btn">
          <button>Shop NOw</button>
          <button className="secondary-btn">Category</button>
        </div>

        <div className="shopping">
          <p>Also Available On</p>
          <div className="brand-icon">
            <img src="/images/flipkart.png" alt="" />
            <img src="/images/amazon.png" alt="" />
          </div>
        </div>
      </section>
      <section className="hero-image">
        <img src="/images/shoe_image.png" alt="" />
      </section>
    </main>
  );
};

export default Hero;
