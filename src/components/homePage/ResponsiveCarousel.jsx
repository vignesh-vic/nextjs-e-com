import React, { useRef, useState, useEffect, memo } from "react";
import {
  StackedCarousel,
  ResponsiveContainer,
} from "react-stacked-center-carousel";
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight,
} from "react-icons/md";
import { getDealsData } from "@/Api/dealsCarousel.jsx";
import { useRouter } from "next/router";
import { ImageUrl } from "@/utils/ImageUrl";
import { useQuery } from "react-query";

function ResponsiveCarousel() {
  const maxVisibleSlide = 9;
  const requiredItems = Math.ceil((maxVisibleSlide + 1) / 2);
  const [carouselData, setCarouselData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const ref = useRef(null);

  const { data, isLoading } = useQuery("Dealsdata", getDealsData, {
    staleTime: 1000 * 60 * 5,
    cacheTime: 1000 * 60 * 10,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing after first load
        }
      },
      { root: null, threshold: 0.2 } // Trigger when 20% of the component is visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  let dealsData = data?.data || [];

  useEffect(() => {
    if (dealsData && dealsData !== undefined) {
      let updatedData = dealsData;
      if (dealsData.length < requiredItems) {
        const placeholders = Array.from(
          { length: requiredItems - dealsData.length },
          (_, index) => ({
            id: `placeholder-${index}`,
            brand: "brand",
            variants: [{ images: ["carousel Image"] }],
          })
        );
        updatedData = [...dealsData, ...placeholders];
      }

      setCarouselData((prevData) => {
        // Avoid unnecessary re-renders
        const isSame = JSON.stringify(prevData) === JSON.stringify(updatedData);
        return isSame ? prevData : updatedData;
      });
    }
  }, [dealsData, requiredItems]);

  return (
    <div
      className="bg-gradient-to-b from-zinc-800 to-slate-800  mb-5 flex flex-col  p-8 relative"
      ref={sectionRef}
    >
      <div className="text-center">
        <h1 className=" font-bold text-3xl text-slate-100">
          Don't Miss The Deals
        </h1>
        <div className="flex justify-center items-center p-5 text-center">
          <p className="w-[70%] md:w-[50%] text-slate-100 ">
            Grab incredible discounts on your favorite products! Limited-time
            offers you won't want to miss—shop now and save big!
          </p>
        </div>
      </div>
      {isLoading ? (
        <div className="flex justify-center items-center h-80">
          <div className="p-10 w-full h-full bg-gray-100 opacity-10 animate-pulse flex gap-5 sm:gap-3  justify-between rounded-md">
            <div className=" w-[200px]  bg-gray-400 opacity-10 animate-pulse rounded-md "></div>
            <div className="w-[200px]   bg-gray-400 opacity-10 animate-pulse rounded-md "></div>
            <div className="w-[200px]   bg-gray-400 opacity-10 animate-pulse rounded-md "></div>
            <div className="w-[200px]   bg-gray-400 opacity-10 animate-pulse rounded-md "></div>
            <div className="w-[200px]   bg-gray-400 opacity-10 animate-pulse rounded-md "></div>
            <div className="w-[200px]   bg-gray-400 opacity-10 animate-pulse rounded-md "></div>
          </div>
        </div>
      ) : (
          <ResponsiveContainer
            carouselRef={ref}
            render={(width, carouselRef) => (
              <StackedCarousel
                ref={carouselRef}
                slideComponent={Slide}
                slideWidth={250}
                carouselWidth={width}
                data={carouselData}
                maxVisibleSlide={9}
                disableSwipe
                customScales={[1, 0.9, 0.8, 0.7, 0.6, 0.5]}
                transitionTime={450}
              />
            )}
          />
      )}
      <div className="flex ">
        <div
          className="rounded-full bg-white text-3xl m-2 cursor-pointer absolute top-[380px] md:top-80 md:left-24 z-10"
          onClick={() => ref.current?.goBack()}
        >
          <MdOutlineKeyboardArrowLeft style={{ fontSize: 35 }} />
        </div>
      </div>

      <div className="flex ">
        <div
          className="rounded-full bg-white text-3xl m-2 cursor-pointer absolute  right-10 top-[380px]   md:top-80 md:right-16 z-10 "
          onClick={() => ref.current?.goNext()}
        >
          <MdOutlineKeyboardArrowRight style={{ fontSize: 35 }} />
        </div>
      </div>
    </div>
  );
}

const Slide = memo(function (props) {
  const { data, dataIndex, isCenterSlide, swipeTo, slideIndex } = props;
  const [loaded, setLoaded] = useState(false);
  const [loadDelay, setLoadDelay] = useState(null);
  const [removeDelay, setRemoveDelay] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (isCenterSlide) {
      clearTimeout(removeDelay);
      setLoadDelay(setTimeout(() => setLoaded(true), 1000));
    } else {
      clearTimeout(loadDelay);
      if (loaded) setRemoveDelay(setTimeout(() => setLoaded(false), 1000));
    }
  }, [isCenterSlide, loaded]);

  useEffect(() => {
    return () => {
      clearTimeout(loadDelay);
      clearTimeout(removeDelay);
    };
  }, [loadDelay, removeDelay]);

  const randomLightBgColors = [
    "bg-purple-500",
    "bg-pink-500",
    "bg-red-500",
    "bg-green-500",
    "bg-blue-500",
    "bg-yellow-500",
    "bg-pink-500",
    "bg-gray-500",
    "bg-amber-500",
    "bg-blue-500",
    "bg-cyan-500",
  ];
  
  const { id, brand, variants } = data[dataIndex];

  return (
    <div className="twitch-card " draggable={false}>
      <div className={`cover fill ${isCenterSlide && loaded ? "off" : "on"}`}>
        <div
          className="card-overlay fill "
          onClick={() => {
            if (!isCenterSlide) swipeTo(slideIndex);
          }}
        />
        <div
          className={`duration-300   mb-0  h-[370px] bg-white  bg-no-repeat  w-[300px] border  transition-all relative flex justify-center cursor-pointer rounded-md ${
            isCenterSlide
              ? "grayscale-0 brightness-100"
              : "grayscale brightness-50"
          }`}
          onClick={() =>
            router.push(`/product/${id}?variantId=${variants[0]?.id}`)
          }
        >
          <img
            className=" mb-0  rounded-md bg-no-repeat h-[250px] w-full  p-2 mt-0 object-contain "
            src={ImageUrl + data[dataIndex].variants[0]?.images[0]}
            alt="carousel Image"
          />
          <div className="absolute bottom-8">
            <div className="flex justify-center">
              {brand && (
                <img
                  className=" m-1 h-10 rounded-md w-20 mb-5 text-center object-contain "
                  src={ImageUrl + brand}
                  alt="brand"
                />
              )}
            </div>
            <p className="text-orange-400  font-bold  mt-0 ">
              Up to {variants[0]?.discount} % Off
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

export default ResponsiveCarousel;
