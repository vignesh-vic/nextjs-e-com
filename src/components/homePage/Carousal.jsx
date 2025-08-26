import { useState, useEffect, useMemo } from "react";

export default function Carousel({
  children: slides,
  autoSlide = false,
  autoSlideInterval = 6000,

}) {
  const [curr, setCurr] = useState(0);

  const next = () => {
    if (!slides) return;
    setCurr((prevCurr) => (prevCurr === slides.length - 1 ? 0 : prevCurr + 1));
  };

  useEffect(() => {
    if (!autoSlide) return;
    const slideInterval = setInterval(next, autoSlideInterval);

    return () => clearInterval(slideInterval);
  }, [autoSlide, autoSlideInterval, slides]);

  const renderedSlides = useMemo(() =>
    slides?.map((slide, index) => (
      <div key={index} className="w-full flex-shrink-0 flex-wrap">
        {slide}
      </div>
    )),
    [slides]);

  return (
    <div className="overflow-hidden relative max-w-[100%]">
      <div
        className="flex transition-transform ease-out duration-500"
        style={{ transform: `translateX(-${curr * 100}%)` }}
      >
        {renderedSlides}

      </div>
      {/* Navigation Dots */}
      <div className="absolute bottom-4 right-0 left-0">
        <div className="flex items-center justify-center gap-2">
          {slides &&
            slides?.map((_, i) => (
              <div
                key={i}
                onClick={() => setCurr(i)}
                className={`transition-all w-2 h-2 bg-white rounded-full cursor-pointer ${curr === i ? "p-1 bg-opacity-100" : "bg-opacity-50"
                  }`}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
