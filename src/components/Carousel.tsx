import { useEffect, useState } from "react";

const slides = [
  {
    image: "https://via.placeholder.com/1200x400?text=Slide+1",
    title: "Welcome to MyStore",
    subtitle: "Discover amazing products at great prices",
  },
  {
    image: "https://via.placeholder.com/1200x400?text=Slide+2",
    title: "Latest Collections",
    subtitle: "Upgrade your style today",
  },
  {
    image: "https://via.placeholder.com/1200x400?text=Slide+3",
    title: "Exclusive Offers",
    subtitle: "Limited time deals just for you",
  },
];

export const Carousel = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Slides */}
      <div
        className="flex transition-transform duration-700"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div key={idx} className="relative w-full flex-shrink-0">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-64 sm:h-96 object-cover"
            />
            {/* Overlay text */}
            <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-center text-white px-4">
              <h2 className="text-2xl sm:text-4xl font-bold">{slide.title}</h2>
              <p className="mt-2 text-sm sm:text-lg">{slide.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={`w-3 h-3 rounded-full ${
              current === idx ? "bg-white" : "bg-white/50"
            }`}
            onClick={() => setCurrent(idx)}
          />
        ))}
      </div>
    </div>
  );
};
