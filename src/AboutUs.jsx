import React from 'react';
import './AboutUs.css';

function AboutUs() {
  return (
    <div className="about-us-container">
      {/* <h1 className="about-us-heading">About Us</h1> */}
      <p className="about-us-description">Welcome to Paradise Nursery, where green meets serenity!</p>
      <p className="about-us-content">
        At Paradise Nursery, we are passionate about bringing nature closer to you. Our mission is to provide a wide range of 
        high-quality plants that not only enhance the beauty of your surroundings but also contribute to a healthier and 
        more sustainable lifestyle. From air-purifying indoor plants to vibrant outdoor blooms, we carefully select each 
        plant to ensure it meets our strict standards of quality and care.
      </p>
      {/* <p className="about-us-content">
        Whether you are a seasoned gardener or just starting your plant journey, our team of experts is here to support you 
        every step of the way. We believe that every space deserves a touch of green, and we are dedicated to helping you 
        create your own little paradise.
      </p> */}
      <p className="about-us-content">
        Join us in our mission to create a greener, healthier world. Visit Paradise Nursery today and experience the 
        beauty of nature right at your doorstep.
      </p>
    </div>
  );
}

export default AboutUs;
