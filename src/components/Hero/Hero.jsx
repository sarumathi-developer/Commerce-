import React, { useState, useEffect } from "react";
import Image1 from "../../assets/hero/headphone.png";
import Image2 from "../../assets/category/vr.png";
import Image3 from "../../assets/category/macbook.png";

const HeroData = [
  {
    id: 1,
    img: Image1,
    subtitle: "Beats Solo",
    title: "Wireless",
    title2: "Headphone",
  },
  {
    id: 2,
    img: Image2,
    subtitle: "Virtual Reality",
    title: "Modern",
    title2: "VR Headset",
  },
  {
    id: 3,
    img: Image3,
    subtitle: "Apple Product",
    title: "MacBook",
    title2: "Latest Model",
  },
];

const Hero = ({ handleOrderPopup }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HeroData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => setCurrentSlide(index);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HeroData.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + HeroData.length) % HeroData.length);

  const currentData = HeroData[currentSlide];

  return (
    <section className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white py-10">
      <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">

          {/* Left Side Text */}
          <div className="text-center sm:text-left">
            <p
              data-aos="zoom-out"
              data-aos-duration="500"
              data-aos-once="true"
              className="text-sm text-black-500 dark:text-gray-400"
            >
              {currentData.subtitle}
            </p>

            <h2
              data-aos="zoom-out"
              data-aos-duration="500"
              data-aos-once="true"
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              {currentData.title}
              <span className="block text-gray-600 dark:text-gray-400">
                {currentData.title2}
              </span>
            </h2>

            <button
              data-aos="fade-up"
              data-aos-offset="0"
              data-aos-duration="500"
              data-aos-delay="300"
              onClick={handleOrderPopup}
              className="mt-4 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-gray-700"
            >
              Shop Now
            </button>
          </div>

          {/* Right Side Image */}
          <div
            data-aos="zoom-in"
            data-aos-once="true"
            className="relative flex justify-center items-center z-10"
          >
            <div className="w-full h-64 sm:h-80 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
              <img
                src={currentData.img}
                alt={currentData.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {/* Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-red-600 text-white p-2 rounded-full hover:bg-gray-700"
            >
              ❮
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-red-600 text-white p-2 rounded-full hover:bg-gray-700"
            >
              ❯
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {HeroData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide
                  ? "bg-indigo-600"
                  : "bg-gray-400 dark:bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
