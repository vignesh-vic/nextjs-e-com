import React, { useEffect, useMemo, useState } from "react";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { FiStar } from "react-icons/fi";
import { FaShareSquare } from "react-icons/fa";
import Drawer from "@/layouts/Drawer";
import { useRouter } from "next/router";
import { getSingleProductView } from "@/Api/singleProductView";
import { ImageUrl } from "@/utils/ImageUrl";
import { useDispatch, useSelector } from "react-redux";
import { addTocart } from "@/slices/cart/CartItemsSlice";
import { setIsLogin, setIsModel } from "@/slices/authenticationSlice";
import RoundLoader from "@/components/ui/roundLoader";
import Footerblog from "@/components/singleProductNav/Footerblog";
import TabNavigation from "@/components/singleProductNav/TabNavigation";
import "../../components/homePage/heartAni.css";
import { addWishList } from "@/Api/WhishListApi";
import RelatedSingleProducts from "@/components/singleProductNav/RelatedSingleProducts";
import ReactImageMagnify from "react-image-magnify";
import PopUpModel from "@/layouts/PopUpModel ";
import Enquiry from "@/components/Enquiry";
import { addtoCartApi } from "@/Api/cartApi";
import Loading from "./loading";

const ViewProduct = () => {
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [singleProduct, setSingleProduct] = useState(null);
  const [quickView, setQuickView] = useState(null);
  const router = useRouter();
  const dispatch = useDispatch();
  const { productId, variantId } = router.query;
  const { cartItems } = useSelector((state) => state.cartItemsState);
  const [qty, setQty] = useState(1);
  const [Click, setClick] = useState("");
  const [variants, setVariants] = useState(null);
  const { user } = useSelector((state) => state?.userState);
  const [cartLoading, setcartLoading] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);


  const getViewproductApi = async (id) => {
    setLoading(true);
    try {
      const resData = await getSingleProductView(id, variantId, user);
      setSingleProduct(resData?.data[0]);
      setVariants(resData?.data[0]?.variants[0]);
    } catch (error) {
      console.log("error at getSingleProduct", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (productId || variantId) {
      getViewproductApi(productId);
    }
  }, [productId, variantId]);

  const toggleDrawer = () => {
    setDrawerOpen(!isDrawerOpen);
  };

  const isProductInCart = useMemo(
    () => (productId) => cartItems?.some((item) => item?.variantId === productId),
    [cartItems]
  );

  const handleAddToCart = async (data) => {
    setcartLoading(data?.id);
    const storedData = localStorage.getItem("user");
    const localData = JSON.parse(storedData);
    const userData = localStorage.getItem("userProfileInfo");
    const userInfo = JSON.parse(userData);
    if (localData && userInfo) {
      try {
        const cartData = {
          id: singleProduct?.id,
          variantId: singleProduct?.variants[0].id,
          stockId: singleProduct?.id,
          qty,
          vendorId: singleProduct?.vendorId,
          email: userInfo.email_id,
          couponCode: singleProduct.coupon,
        };
        const res = await addtoCartApi(localData, cartData);
        if (res?.success === true) {
          dispatch(addTocart(res?.data[0]));
        }
      } catch (error) {
        console.log("error at AddTocart", error);
      } finally {
        setcartLoading(null);
      }
    } else {
      dispatch(setIsModel(true));
      dispatch(setIsLogin(true));
      setcartLoading(null);
    }
  };

  const variantChange = async (id) => {
    setLoading(true);
    try {
      router.push(
        {
          pathname: router.pathname,
          query: { ...router.query, variantId: id },
        },
        undefined,
        { shallow: true }
      );
      const resData = await getSingleProductView(productId, id, user);
      setVariants(resData?.data[0]?.variants[0]);
    } catch (error) {
      console.log("error at getSingleProduct", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleLiked = async (product) => {
    if (!user) {
      dispatch(setIsModel(true));
      dispatch(setIsLogin(true));
      return;
    }
    try {
      if (user) {
        setSingleProduct((prevProducts) => ({
          ...prevProducts,
          isWishlist: !prevProducts.isWishlist,
        }));
        const newIsWishlist = !product.isWishlist;
        const data = {
          id: user.id,
          stockId: product.id,
          isWishlist: newIsWishlist,
        };
        await addWishList(data);
      }
    } catch (error) {
      console.log("error at whishList", error);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      const currentURL = `${window.location.origin}${router.asPath}`;
      try {
        await navigator.share({
          title: singleProduct?.productName,
          text: "Check out this product!",
          url: currentURL,
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      alert("Sharing is not supported on this browser.");
    }
  };


  const onClose = () => {
    setIsOpen(!isOpen);
  };

  const handleEnquiry = () => {
    setIsOpen(true);

  }

  return (
    <>
      {singleProduct ? (
        <div className="w-[85%] mx-auto md:mx-5 capitalize scrollbar-none">
          {loading ? (
            <Loading />
          ) : (
            <div className=" relative  flex flex-col md:flex-row gap-x-1 sm:gap-x-10">
              <div className="flex ">
                <div>
                  <div className="text-black py-5"></div>
                  {variants && (
                    <>
                      <div className="flex gap-x-3" key={variants.id}>
                        <div className="space-y-5">
                          {variants?.images?.map((data, index) => (
                            <div className="h-[75px] w-[70px] " key={index}>
                              <img
                                key={index}
                                src={`${ImageUrl}${data}`}
                                className={` p-1 rounded-md w-full h-full object-contain  cursor-pointer border ${Click === `${ImageUrl}${data}`
                                  ? "border-orange-400 border-[2px]"
                                  : " border-gray-400 border-[1.5px]"
                                  }`}
                                alt={`productImage-${index}`}
                                onClick={() => setClick(`${ImageUrl}${data}`)}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="flex relative  ">
                          <div className="w-[255px] md:w-[350px] justify-center items-center    
                                                        border-[1.5px] rounded-md border-gray-400  bg-white inline-flex">
                            {/* Favorite Icon */}

                            <div
                              onClick={() => {
                                toggleLiked(singleProduct);
                              }}
                              className={`heart-icon absolute right-[0%] top-[0%] z-10
                                                     ${singleProduct?.isWishlist
                                  ? "liked"
                                  : ""
                                }`}
                            ></div>
                            <div className="p-1">
                              <ReactImageMagnify
                                {...{
                                  smallImage: {
                                    alt: "Product image",
                                    isFluidWidth: true,
                                    src:
                                      Click ||
                                      `${ImageUrl}${variants?.images[0]}`,
                                    sizes:
                                      "(max-width: 480px) 100vw, (max-width: 1200px) 30vw, 360px",
                                  },
                                  largeImage: {
                                    src:
                                      Click ||
                                      `${ImageUrl}${variants?.images[0]}`,
                                    width: 1500,
                                    height: 1000,
                                  },
                                  enlargedImageContainerDimensions: {
                                    width: 1200, // Adjust the width of the container
                                    height: "130%", // Adjust the height of the container
                                  },
                                  enlargedImageStyle: {
                                    objectFit: "contain", // Adjusts image scaling behavior
                                    objectPosition: "end", // Centers the zoomed image
                                    backgroundColor: "white",
                                    width: "100%",
                                    height: "100%",
                                  },
                                  enlargedImagePosition: "beside",
                                  shouldUsePositiveSpaceLens: true, // Corrected to boolean
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="py-5 flex gap-x-5 justify-between ">
                        {
                          singleProduct?.productType != 'enquiry' &&
                          <button
                            className={`flex-1 ${cartLoading === variants?.id
                              ? "cursor-not-allowed opacity-50  pointer-events-none"
                              : ""
                              } bg-orange-400 rounded-md text-[20px]  text-white py-3 text-center font-semibold cursor-pointer`}
                            onClick={
                              isProductInCart(variants?.id)
                                ? () => router.push(`/cart/CartItems`)
                                : () => {
                                  handleAddToCart(variants);
                                }
                            }
                            disabled={cartLoading == variants?.id}
                          >
                            {isProductInCart(variants?.id) ? (
                              <button>VIEW CART</button>
                            ) : (
                              <button>ADD TO CART</button>
                            )}
                          </button>
                        }
                        {
                          singleProduct?.productType == 'enquiry' &&
                          <button
                            className={`flex-1  bg-orange-400 rounded-md text-[20px]  text-white py-3 text-center font-semibold cursor-pointer`}
                            onClick={
                              handleEnquiry
                            }
                          >
                            Enquiry now
                          </button>
                        }
                      </div>
                      <div className="text-black flex items-center text-[18px] gap-x-10 py-2">
                        <div
                          className="gap-x-3 flex items-center cursor-pointer"
                          onClick={() => {
                            handleShare();
                          }}
                        >
                          <FaShareSquare className="text-gray-400" />
                          <span> Share</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {singleProduct && singleProduct != undefined && (
                <div className="sm:py-10  flex-1 text-black items-center ">
                  <h4 className="text-[25px] capitalize md:text-[25px] font-bold font-poppins ">
                    {singleProduct?.productName}
                  </h4>
                  <div className="space-y-6">
                    {/* Ratings */}
                    <div className="flex items-center space-x-1  mt-1">
                      {Array.from({ length: singleProduct?.rating })?.map(
                        (_, index) => (
                          <FaStar key={index} color="orange" size={20} />
                        )
                      )}
                      {Array.from({
                        length: 5 - parseInt(singleProduct?.rating),
                      })?.map((_, index) => (
                        <FiStar color="orange" key={index} size={0} />
                      ))}
                      {
                        singleProduct?.reviews ? <span className="text-xs text-gray-500 ml-1">
                          ({singleProduct?.reviews})
                        </span> : ''
                      }
                    </div>

                    <div className="flex gap-x-5 items-center">
                      <h1 className="font-bold md:text-2xl">
                        {" "}
                        Rs.{variants?.userPrice}
                      </h1>
                      {
                        variants?.discount != 0 &&
                        <span className="bg-orange-200 border border-gray-400 text-[10px] md:text-xs py-1 px-2 rounded-sm">
                          {" "}
                          {variants?.discount}% OFF
                        </span>
                      }
                      <div className="text-xs ">
                        {
                          singleProduct?.productType != 'enquiry' &&

                          <div className="flex md:gap-x-2 items-center justify-center  border border-black  py-1 px-2   rounded-sm md:w-44">

                            <>
                              <p className=" border-black md:text-sm text-blue-600">
                                Shipping Charge:
                              </p>
                              <span className="mt-1 ">
                                Rs.{singleProduct?.shipPrice}
                              </span>
                            </>

                          </div>
                        }
                      </div>
                    </div>

                    <span className=" text-sm">
                      MRP:{" "}
                      <span className="line-through text-gray-400">
                        Rs.{variants?.strikePrice}
                      </span>
                    </span>

                    <div className="mt-1">
                      {Object.keys(singleProduct.variantKeys.color).length >
                        1 ? (
                        Object.entries(singleProduct.variantKeys).map(
                          ([key, value]) => {
                            return (
                              <div key={key} className="">
                                <p className=" my-2 text-gray-600">{key}:</p>
                                <p className=" my-2 flex gap-5">
                                  {" "}
                                  {value?.map((variant) => {
                                    return (
                                      <p
                                        key={variant.id}
                                        style={
                                          key == "color"
                                            ? {
                                              backgroundColor:
                                                variant.value || "#13f27f",
                                              height: 40,
                                              width: 40,
                                              borderRadius: "100%",
                                            }
                                            : {}
                                        }
                                        className={`flex text-xs px-3 ${variant?.id == variants?.id
                                          ? "border-orange-400 border-2 "
                                          : " border-gray-300 border-2"
                                          } rounded-sm cursor-pointer `}
                                        onClick={() => {
                                          variantChange(variant.id);
                                        }}
                                      >
                                        {key != "color" && variant?.value}
                                      </p>
                                    );
                                  })}
                                </p>
                              </div>
                            );
                          }
                        )
                      ) : (
                        <div></div>
                      )}


                    </div>

                    {
                      singleProduct?.coupon != 'NA' &&
                      <div className="border-2 border-dashed flex w-[70%] md:w-[40%] justify-between py-2 px-2 items-center bg-blue-100 border-blue-800 rounded-md ">
                        <img
                          src="/percentage-circle.png "
                          className="object-contain w-8"
                          alt=""
                        />
                        <div className="flex flex-col">
                          <span className="font-semibold md:text-[12px]">
                            Extra 10% Off
                          </span>
                          <span className="font-bold md:text-[15px] uppercase">
                            Code: {singleProduct?.coupon}
                          </span>
                        </div>
                        <img
                          src="/move.png "
                          className="object-contain w-6"
                          alt=""
                        />
                      </div>
                    }

                  </div>
                </div>
              )}
            </div>
          )}
          <div className="my-5">
            <TabNavigation variants={variants} />
          </div>
          {/* Drawer Component */}
          <Drawer isOpen={isDrawerOpen} onClose={toggleDrawer}>
            <div className="  overflow-y-scroll scrollbar-thin max-h-[600px] ">
              <div className="py-7 px-3 space-y-5 ">
                <div className="flex  gap-x-3">
                  <div>
                    <img
                      src={`${ImageUrl}${quickView?.images[0]}`}
                      width={500}
                      alt=""
                      style={{ height: "200px", width: "400px" }}
                    />
                  </div>
                  <div className="space-y-3">
                    <h1 className=" capitalize font-bold font-poppins text-[14px]">
                      {quickView?.productName}
                    </h1>
                    {/* Ratings */}
                    <div className="flex items-center gap-x-0.5 text-black ">
                      <div className="flex items-center space-x-1 text-yellow-400 ">
                        {Array.from({
                          length: Math.floor(quickView?.rating),
                        }).map((_, index) => (
                          <FaStar key={`full-${index}`} />
                        ))}
                        {parseInt(quickView?.rating) % 1 !== 0 && (
                          <FaStarHalfAlt key="half" />
                        )}

                        {Array.from({
                          length: 5 - parseInt(quickView?.rating),
                        }).map((_, index) => (
                          <FaStar
                            key={`empty-${index}`}
                            className="text-gray-300"
                          />
                        ))}
                        <span className="text-xs text-gray-500 ml-1 ">
                          {/* ({product.reviews}) */}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center gap-x-10 font-semibold text-[16px] ">
                  <button
                    className="px-7 py-3 bg-gray-200 rounded-sm"
                    onClick={() => router.push(`/cart/CartItems`)}
                  >
                    VIEW CART
                  </button>
                  <button
                    className="px-7 py-3 bg-gray-200 rounded-sm"
                    onClick={() => router.push(`/checkout/Order`)}
                  >
                    CHECKOUT
                  </button>
                </div>
              </div>
            </div>
          </Drawer>
        </div>
      ) : (
        <RoundLoader />
      )}
      <RelatedSingleProducts singleProduct={singleProduct} />
      <Footerblog />

      <PopUpModel isOpen={isOpen} onClose={onClose}>
        <Enquiry onClose={onClose} singleProduct={singleProduct} />
      </PopUpModel>
    </>
  );
};

export default ViewProduct;
