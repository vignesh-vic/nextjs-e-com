import React, { useEffect, useRef, useState } from "react";
import { FaStar } from "react-icons/fa";
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight,
} from "react-icons/md";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getFeatureProducts } from "@/Api/featureProducts.jsx";
import { ImageUrl } from "@/utils/ImageUrl";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { addWishList } from "@/Api/WhishListApi";
import "./heartAni.css";
import { useQuery, useQueryClient, useMutation } from "react-query";
import { setIsLogin, setIsModel } from "@/slices/authenticationSlice";
import { CiStar } from "react-icons/ci";
var settings = {
  dots: true,
  infinite: false,
  speed: 500,
  rows: 2,
  slidesToShow: 3.4,
  slidesToScroll: 1,
  initialSlide: 0,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        infinite: true,
        dots: true,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        initialSlide: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

const FeatureProducts = () => {
  const queryClient = useQueryClient();
  const sliderRef = useRef(null);
  const sectionRef = useRef(null);

  const { user } = useSelector((state) => state?.userState);
  const [isVisible, setIsVisible] = useState(false);
  const dispatch = useDispatch();
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const { data: featureProducts, isLoading } = useQuery({
    queryKey: ["FeatureProducts", user?.id],
    queryFn: () => getFeatureProducts(user),
    staleTime: 1000 * 60 * 5,
    cacheTime: 1000 * 60 * 10,
    enabled: isVisible,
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

  const mutation = useMutation(addWishList, {
    onSuccess: () => {
      queryClient.invalidateQueries(["FeatureProducts", user?.id]);
    },
  });

  const toggleLiked = async (product) => {
    if (!user) {
      dispatch(setIsModel(true));
      dispatch(setIsLogin(true));
      return;
    }

    queryClient.setQueryData(["FeatureProducts", user?.id], (oldData) => {
      return {
        ...oldData,
        data: oldData?.data?.map((data) =>
          data.id === product.id
            ? { ...data, isWishlist: !data.isWishlist }
            : data
        ),
      };
    });

    const newIsWishlist = !product.isWishlist;
    const requestData = {
      id: user.id,
      stockId: product.id,
      isWishlist: newIsWishlist,
    };

    const response = await mutation.mutateAsync(requestData);
    if (response.success == false) {
      queryClient.setQueryData(["FeatureProducts", user?.id], (oldData) => {
        return {
          ...oldData,
          data: oldData?.data?.map((data) =>
            data.id === product.id
              ? { ...data, isWishlist: !data.isWishlist }
              : data
          ),
        };
      });
    }
  };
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
    <div className="w-[95%] mx-auto" ref={sectionRef}>
      <div className="flex justify-between items-center mt-6">
        <h1 className="font-bold text-2xl pl-5">Feature Products</h1>

        <div className="flex justify-between items-center gap-x-2">
          <div
            className="rounded-full bg-slate-200 text-3xl cursor-pointer"
            onClick={scrollLeftFunc}
          >
            <MdOutlineKeyboardArrowLeft />
          </div>
          <div className="rounded-full bg-slate-200 text-3xl cursor-pointer">
            <MdOutlineKeyboardArrowRight
              onClick={scrollRightFunc}
            />
          </div>
        </div>
      </div>
      <div className="block">
        {isLoading ? (
          // Render Skeleton Loader
          <Slider
            {...settings}
            className="overflow-hidden mt-4"
            ref={sliderRef}
          >
            {Array.from({ length: 10 }).map((_, index) => (
              <div key={index}>{renderSkeleton()}</div>
            ))}
          </Slider>
        ) : (
          <div
            ref={sliderRef}
            className="overflow-x-auto px-4 w-full cursor-grab active:cursor-grabbing scroll-smooth no-scrollbar"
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
            <div className="grid grid-rows-2 grid-flow-col auto-cols-max ">
              {featureProducts?.data &&
                featureProducts != undefined &&
                featureProducts?.data?.length > 0 &&
                featureProducts?.data?.map((product, i) => (
                  <div className="mb-2 py-5  cursor-pointer relative  " key={i}>
                    <div
                      className=" "
                      onClick={() => {
                        toggleLiked(product);
                      }}
                    >
                      <div
                        className={`heart-icon absolute   left-[52%] top-[4%] z-10 ${product.isWishlist ? "liked" : ""
                          }`}
                      ></div>
                    </div>
                    <Link
                      href={`/product/${product?.id}?variantId=${product.variants[0]?.id}`}
                    >
                      <div className="flex flex-1 mx-3  md:mx-5">
                        <div className="flex justify-center items-center">
                          <div className="grid grid-cols-7 grid-rows-2 gap-3 max-h-[600px] max-w-[320px] md:max-w-[380px]">
                            <div className="relative col-span-5 row-span-2  rounded-md bg-white border-gray-200 border shadow-md flex justify-center items-center px-5">
                              <img
                                src={`${ImageUrl}${product?.variants[0]?.images[0]}`}
                                className="object-contain w-full  h-[200px] rounded-md"
                                alt="Main Product"
                              />
                            </div>

                            <img
                              src={`${ImageUrl}${product?.variants[0]?.images[1]}`}
                              className="object-contain w-full h-[120px] rounded-md col-span-2 border shadow-md flex justify-center  items-center"
                              alt="Secondary Product Image"
                            />

                            <img
                              src={`${ImageUrl}${product?.variants[0]?.images[2]}`}
                              className="object-contain w-full h-[120px] col-span-2 border shadow-md rounded-md flex justify-center items-center"
                              alt="Secondary Product Image"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex mx-5 justify-between mt-2 capitalize ">
                        <div className="">
                          <h3 className="text-sm font-semibold capitalize text-gray-800">
                            {product.productName.slice(0, 23)}...
                          </h3>
                        </div>
                        {/* Ratings */}
                        {
                          product?.rating !=0 &&
                          <div className="flex items-center space-x-1 text-orange-400 mt-1">
                            {Array.from({ length: product.rating }).map(
                              (_, index) => (
                                <FaStar key={index} size={12} />
                              )
                            )}
                            {Array.from({ length: 5 - product.rating }).map(
                              (_, index) => (
                                <CiStar
                                  key={index}
                                  size={15}
                                  className="text-orange-400"
                                />
                              )
                            )}
                            <span className="text-xs text-gray-900 ml-1">
                              ({product.reviews})
                            </span>
                          </div>
                        }
                      </div>
                      <div className="flex mx-5 justify-between mt-2  ">
                        {/* Pricing */}
                        <div className="flex items-baseline space-x-2">
                          <span className="  text-gray-800 font-bold">
                            Rs.{product?.variants[0]?.userPrice}
                          </span>
                          <div className="">
                            <span className="text-[12px] line-through text-gray-400">
                              Rs.{product?.variants[0]?.strikePrice}
                            </span>
                          </div>
                        </div>

                        {/* Discount Badge */}
                        {
                          product?.variants[0]?.discount != 0 &&
                          <div className="bg-[#ffe6bc] text-[11px] border-2 border-gray-200 rounded-sm font-bold px-2 py-1 mb-2 ">
                            {product?.variants[0].discount}%
                            <span className="">OFF</span>
                          </div>
                        }
                      </div>
                    </Link>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeatureProducts;

const renderSkeleton = () => (
  <div className="flex gap-x-2 mb-5 animate-pulse">
    <div className="ml-5 w-[220px] h-[300px] bg-gray-300 rounded-md "></div>
    <div className="inline-flex flex-col justify-between ">
      <div className="w-[150px] h-[145px] bg-gray-300 rounded-md "></div>
      <div className="w-[150px] h-[145px] bg-gray-300 rounded-md "></div>
    </div>
  </div>
);
