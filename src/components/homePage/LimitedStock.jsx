import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight,
} from "react-icons/md";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getLimitedStock, getSubCategories } from "@/Api/limitedStock";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { addTocart } from "@/slices/cart/CartItemsSlice";
import Login from "@/authentication/Login";
import { ImageUrl } from "@/utils/ImageUrl";
import { setIsLogin, setIsModel } from "@/slices/authenticationSlice";
import "./heartAni.css";
import { addWishList } from "@/Api/WhishListApi";
import { useMutation, useQuery, useQueryClient } from "react-query";
import ProductCard from "@/layouts/ProductCard";
import { addtoCartApi } from "@/Api/cartApi";


var settings = {
  dots: true,
  infinite: false,
  speed: 500,
  rows: 2,
  slidesToShow: 6,
  slidesToScroll: 1,
  initialSlide: 0,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: false,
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
let initialSubCategory = 1;

function LimitedStock() {
  const sliderRef = useRef(null);
  const queryClient = useQueryClient();
  const [openLogin, setOpenLogin] = useState(false);
  const [qty, setQty] = useState("1");
  const router = useRouter();
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cartItemsState);
  const [selectedSubcategory, setSelectedSubcategory] =
    useState(initialSubCategory);
  const { user } = useSelector((state) => state?.userState);
  const [cartLoading, setcartLoading] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const { data } = useQuery("subcategories", getSubCategories, {
    staleTime: 1000 * 60 * 5,
    cacheTime: 1000 * 60 * 10,
    enabled: isVisible,
  });

  let subCategories = data?.data?.slice(16, 19);

  const { data: stockData, isLoading } = useQuery({
    queryKey: ["getLimitedStock", initialSubCategory, user?.id],
    queryFn: () => getLimitedStock(initialSubCategory, user),
    staleTime: 1000 * 60 * 5, // Data is fresh for 5 minutes
    cacheTime: 1000 * 60 * 10, // Data stays in cache for 10 minutes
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

  const handleAddToCart = useCallback(async (data) => {
    setcartLoading(data?.variants[0]?.id);
    const storedData = localStorage.getItem("user");
    const localData = JSON.parse(storedData);
    const userData = localStorage.getItem("userProfileInfo");
    const userInfo = JSON.parse(userData);
    if (localData && userInfo) {
      try {
        const cartData = {
          id: data.id,
          variantId: data.variants[0].id,
          stockId: data.id,
          qty,
          vendorId: data.vendorId,
          email: userInfo.email_id,
          couponCode: data.coupon,
        };

        const res = await addtoCartApi(localData, cartData);
        if (res?.success === true) {
          dispatch(addTocart(res?.data[0]));
          router.push("/cart/CartItems");
        }
      } catch (error) {
        console.log("error at AddTocart", error);
      } finally {
        setcartLoading(null);
      }
    } else {
      dispatch(setIsLogin(true));
      dispatch(setIsModel(true));
      setcartLoading(null);
    }
  },
    [dispatch]
  )

  const isProductInCart = useMemo(
    () => (productId) => cartItems?.some((item) => item?.variantId === productId),
    [cartItems]
  );


  const getSelectedSubcategoryItems = async (id) => {
    initialSubCategory = id;
    setSelectedSubcategory(id);
    // limitedStockApi();
  };

  const mutation = useMutation(addWishList, {
    onSuccess: () => {
      queryClient.invalidateQueries([
        "getLimitedStock",
        initialSubCategory,
        user?.id,
      ]);
    },
  });

  const toggleLiked = useCallback(async (product) => {
    if (!user) {
      dispatch(setIsLogin(true));
      dispatch(setIsModel(true));
      return;
    }
    queryClient.setQueryData(
      ["getLimitedStock", initialSubCategory, user?.id],
      (oldData) => {
        if (!oldData || !oldData.data) return oldData;

        return {
          ...oldData,
          data: oldData?.data?.map((data) =>
            data.id === product.id
              ? { ...data, isWishlist: !data.isWishlist }
              : data
          ),
        };
      }
    );

    const newIsWishlist = !product.isWishlist;
    const requestData = {
      id: user?.id,
      stockId: product.id,
      isWishlist: newIsWishlist,
    };

    const response = await mutation.mutateAsync(requestData);
    if (response.success == false) {
      queryClient.setQueryData(
        ["getLimitedStock", initialSubCategory, user?.id],
        (oldData) => {
          if (!oldData || !oldData.data) return oldData;

          return {
            ...oldData,
            data: oldData?.data?.map((data) =>
              data.id === product.id
                ? { ...data, isWishlist: !data.isWishlist }
                : data
            ),
          };
        }
      );
    }
  },
    [user, dispatch]
  )

  return (
    <div className="w-[95%] mx-auto pl-2" ref={sectionRef}>
      <div className="flex justify-between md:items-center  md:my-5 sm:my-0">
        <div className="md:flex items-center space-y-2">
          <h1 className="font-bold text-2xl ">Limited Stocks</h1>
          <div className="flex items-center flex-wrap gap-2 md:gap-x-4 md:pl-5 ">
            {subCategories &&
              subCategories?.map((item, index) => (
                <button
                  key={index}
                  onClick={() => getSelectedSubcategoryItems(item.id)}
                  className={`border-[1.65px] border-orange-400 transition-transform text-[12px] font-normal rounded-full inline-block py-1 px-3 ${selectedSubcategory === item.id
                    ? "bg-orange-400 text-white"
                    : " hover:bg-orange-400 hover:text-white"
                    }`}
                >
                  {item?.subCategory}
                </button>
              ))}
          </div>
        </div>
        <div className="flex items-center">
          <div
            className="rounded-full bg-slate-200 text-3xl m-2 cursor-pointer"
            onClick={() => sliderRef?.current?.slickPrev()}
          >
            <MdOutlineKeyboardArrowLeft />
          </div>
          <div
            className="rounded-full bg-slate-200 text-3xl m-2 cursor-pointer"
            onClick={() => sliderRef?.current?.slickNext()}
          >
            <MdOutlineKeyboardArrowRight />
          </div>
        </div>
      </div>
      <div className="block">
        <Slider {...settings} className="overflow-hidden" ref={sliderRef}>
          {isLoading
            ? Array.from({ length: 12 }).map((_, index) => (
              <div key={index} className=" mb-5 mt-2  px-4   ">
                <div className="p-4 border border-gray-200 w-[100%] rounded shadow ">
                  <div className="flex   h-48 mb-4 bg-gray-200 rounded"></div>
                  <div className="h-2.5 bg-gray-200 rounded-full max-w-30 mb-4"></div>
                  <div className="h-2 bg-gray-200 rounded-full mb-2.5"></div>
                </div>
              </div>
            ))
            : stockData?.data &&
            stockData?.data != undefined &&
            stockData?.data?.length > 0 &&
            stockData?.data?.map((product, index) => {
              return (
                <div key={index}>
                  <ProductCard
                    key={index}
                    products={product}
                    toggleLiked={toggleLiked}
                    isProductInCart={isProductInCart}
                    handleAddToCart={handleAddToCart}
                    cartLoading={cartLoading}
                    ImageUrl={ImageUrl}
                  />

                </div>
              );
            })}
        </Slider>
      </div>
      {openLogin && <Login />}
    </div>
  );
}

export default LimitedStock;
