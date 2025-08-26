import { getTrendingSearchsApi } from "@/Api/trendingSearches";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import Marquee from "react-fast-marquee";
import { useQuery } from "react-query";

const TrendingSearches = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();
  
  const { data, isLoading } = useQuery(
    "TrendingSearchs",
    getTrendingSearchsApi,
    {
      staleTime: 1000 * 60 * 5,
      cacheTime: 1000 * 60 * 10,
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
      { root: null, threshold: 0.2 } // Trigger when 20% of the component is visible
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-[95%] mx-auto capitalize" ref={sectionRef}>
      <div className="flex justify-between my-4">
        <div className="flex items-center">
          <h1 className="font-semibold text-2xl ">Trending Searches</h1>
        </div>
      </div>
      <div className="flex flex-wrap justify-around gap-2">
        <Marquee
          speed={50}
          pauseOnHover
          gradient={false}
          direction="right"
          className="py-2 rounded-lg "
        >
          {isLoading
            ? Array.from({ length: 24 }).map((_, index) => (
                <div key={index}>
                  <div className="h-7 bg-gray-300 rounded-sm w-28 animate-pulse mx-2"></div>
                </div>
              ))
            : data &&
              data != undefined &&
              data?.data?.length > 0 &&
              data?.data?.map((item, index) => (
                <span
                  key={index}
                  className="bg-[#e5f6f8] shadow-md rounded-md cursor-pointer px-2.5 py-1 text-[14px] text-gray-800 mx-2"
                  onClick={() =>
                    router.push(
                      `/product/${item?.stockId}?variantId=${item?.variantId}`
                    )
                  }
                >
                  {item.searchKey}
                </span>
              ))}
        </Marquee>
        <Marquee
          speed={50}
          pauseOnHover
          gradient={false}
          direction="left"
          className="py-2 rounded-lg  "
        >
          {isLoading
            ? Array.from({ length: 24 }).map((_, index) => (
                <div key={index}>
                  <div className="h-7 bg-gray-300 rounded-sm w-28 animate-pulse mx-2"></div>
                </div>
              ))
            : data &&
              data != undefined &&
              data?.data?.length > 0 &&
              data?.data?.map((item, index) => (
                <span
                  key={index}
                  className="bg-[#e5f6f8] cursor-pointer shadow-md rounded-md px-2.5 py-1 text-[14px] text-gray-800 mx-2"
                  onClick={() =>
                    router.push(
                      `/product/${item?.stockId}?variantId=${item?.variantId}`
                    )
                  }
                >
                  {item.searchKey}
                </span>
              ))}
        </Marquee>
        <Marquee
          speed={50}
          pauseOnHover
          gradient={false}
          direction="right"
          className="py-2 rounded-lg  "
        >
          {isLoading
            ? Array.from({ length: 24 }).map((_, index) => (
                <div key={index}>
                  <div className="h-7 bg-gray-300 rounded-sm w-28 animate-pulse mx-2"></div>
                </div>
              ))
            : data &&
              data != undefined &&
              data?.data?.length > 0 &&
              data?.data?.map((item, index) => (
                <span
                  key={index}
                  className="bg-[#e5f6f8] cursor-pointer shadow-md rounded-md px-2.5 py-1 text-[14px] text-gray-800 mx-2"
                  onClick={() =>
                    router.push(
                      `/product/${item?.stockId}?variantId=${item?.variantId}`
                    )
                  }
                >
                  {item.searchKey}
                </span>
              ))}
        </Marquee>
      </div>
      <div className="m-10"></div>
    </div>
  );
};

export default TrendingSearches;
