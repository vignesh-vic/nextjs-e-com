import React, { useEffect, useRef, useState } from "react";
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight,
} from "react-icons/md";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getTrendingCategory } from "@/Api/trendingCategory";
import { ImageUrl } from "@/utils/ImageUrl";
import { useQuery } from "react-query";

import { useRouter } from "next/router";

const TrendingCategory = () => {
  const sliderRef = useRef(null);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const { data: trendingData, isLoading } = useQuery(
    "TrendingCategory",
    getTrendingCategory,
    {
      staleTime: 1000 * 60 * 5, // Data is fresh for 5 minutes
      cacheTime: 1000 * 60 * 10, // Data stays in cache for 10 minutes
      enabled: isVisible,
    }
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing after first load
        }
      },
      { root: null, threshold: 0.5 } // Trigger when 20% of the component is visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const scrollLeftFunc = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -360, behavior: "smooth" });
    }
  };

  const scrollRightFunc = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 360, behavior: "smooth" });
    }
  };

  const startDragging = (event) => {
    isDragging.current = true;
    startX.current = event.pageX || event.touches[0].pageX;
    scrollLeft.current = sliderRef.current.scrollLeft;
  };

  const stopDragging = () => {
    isDragging.current = false;
  };

  const onDrag = (event) => {
    if (!isDragging.current) return;
    event.preventDefault();
    const x = event.pageX || event.touches[0].pageX;
    const walk = (x - startX.current) * 2;
    sliderRef.current.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <div ref={sectionRef} className="w-[95%] mx-auto">
      {isVisible && (
        <>
          <div className="flex justify-between items-center">
            <h1 className="font-bold text-2xl pl-4">Trending Category</h1>
            <div className="flex justify-end items-center gap-x-2">
              <div>
                <button
                  className="z-10 p-2 bg-slate-100 rounded-full shadow-md"
                  onClick={scrollLeftFunc}
                >
                  <MdOutlineKeyboardArrowLeft size={24} />
                </button>
              </div>
              <div>
                <button
                  className=" z-10 p-2 bg-slate-100 rounded-full shadow-md"
                  onClick={scrollRightFunc}
                >
                  <MdOutlineKeyboardArrowRight size={24} />
                </button>
              </div>
            </div>
          </div>
          <div>
            <div
              ref={sliderRef}
              className="flex   overflow-x-auto md:px-4 w-full cursor-grab active:cursor-grabbing scroll-smooth no-scrollbar"
              onMouseDown={startDragging}
              onMouseLeave={stopDragging}
              onMouseUp={stopDragging}
              onMouseMove={onDrag}
              onTouchStart={startDragging}
              onTouchEnd={stopDragging}
              onTouchMove={(event) => {
                onDrag(event);
                event.preventDefault();
              }}
            >

              {isLoading
                ? Array.from({ length: 10 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center animate-pulse ml-5"
                  >
                    <div className="w-20 h-20 bg-gray-300 rounded-full" />
                  </div>
                ))
                : trendingData?.data?.length > 0 &&
                trendingData.data.map((item, index) => (
                  <div key={index} className="">
                    <div
                      className="flex cursor-pointer  flex-col  items-center justify-center transition-transform duration-300 transform hover:scale-110 mt-5"
                      onClick={() =>
                        router.push(
                          "/category/" +
                          item?.categoryId +
                          "?subcategoryId=" +
                          item.id
                        )
                      }
                    >
                      <img
                        src={ImageUrl + item.image}
                        alt={item.subCategory}
                        height={90}
                        width={90}
                      />
                    </div>
                    <p className="text-center w-44 ">{item.subCategory}</p>
                  </div>
                ))}
            </div>


          </div>

          <div className="flex justify-between md:mx-5 mt-6">
            <div className="bg-offerImage bg-repeat bg-cover w-full">
              <div className="flex justify-around m-3 items-center">
                <h1 className="text-amber-600 md:text-3xl font-bold">
                  SUMMER SALE
                </h1>
                <p className="text-md">
                  <span className="text-[19px] font-semibold md:text-1xl">
                    UPTO 50%{" "}
                  </span>{" "}
                  Discount on Sports Products
                </p>
                <button className="rounded-md p-3 md:px-6 py-2 font-semibold transition duration-300 ease-in-out hover:scale-110 bg-white hover:bg-orange-300 hover:text-white text-amber-600 ">
                  Explore
                </button>
              </div>
            </div>
          </div>
          <div className="m-5"></div>
        </>
      )}
    </div>
  );
};

export default TrendingCategory;
