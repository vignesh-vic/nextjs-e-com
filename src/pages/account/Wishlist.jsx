import React, { useCallback, useEffect, useState } from "react";
import Sidenavleft from "./Sidenavleft";
import { useDispatch, useSelector } from "react-redux";
import { addWishList, getWishListApi } from "@/Api/WhishListApi";
import { ImageUrl } from "@/utils/ImageUrl";
import "../../components/homePage/heartAni.css";
import { useRouter } from "next/router";
import { setIsLogin, setIsModel } from "@/slices/authenticationSlice";
import { addTocart } from "@/slices/cart/CartItemsSlice";
import RoundLoader from "@/components/ui/roundLoader";
import authRoute from "@/authentication/authRoute";
import ProductCard from "@/layouts/ProductCard";
import { addtoCartApi } from "@/Api/cartApi";

const Wishlist = () => {
  const [atp, setAtp] = useState(["", "", "", "", ""]);
  const { user } = useSelector((state) => state?.userState);
  const [whishListData, setWhishListData] = useState([]);
  const [qty, setQty] = useState("1");
  const [loading, setLoading] = useState(false);
  const { cartItems } = useSelector((state) => state.cartItemsState);
  const dispatch = useDispatch();
  const [cartLoading, setcartLoading] = useState(null);

  const handleChange = (value, index) => {
    const newOtp = [...atp];
    newOtp[index] = value.slice(-1);
    setAtp(newOtp);

    // Automatically move to the next input if value is entered
    if (value && index < atp.length - 1) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };



  const getWhishList = async (id) => {
    setLoading(true);
    try {
      const res = await getWishListApi(id);
      if (res.success) {
        setWhishListData(res?.data);
      } else {
        setWhishListData([]);
      }
    } catch (error) {
      console.log("error at getWhishList", error);
    } finally {
      setLoading(false);
    }
  };

  const isProductInCart = (productId) => {
    return cartItems?.some((item) => item?.variantId === productId);
  };

  useEffect(() => {
    if (user) {
      getWhishList(user.id);
    }
  }, [user]);

  const toggleLiked = async (product) => {
    try {
      if (user) {
        const removeWhishlist = whishListData.filter(
          (data) => data.id != product.id
        );
        setWhishListData(removeWhishlist);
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

);

  return (
    <>
      <div className="flex gap-2  bg-gray-100 xl:p-5 ">
        <Sidenavleft />
        <div className="flex-1 ">
          {loading ? (
            <RoundLoader />
          ) : (
            <div className="relative h-full">
              <div className="  py-5 px-5 gap-10 ">
                <div className="bg-gray bg-white  text-black  space-y-10">
                  <div className="    ">
                    <div className="grid grid-cols-4 gap-3 p-2">
                      {whishListData &&
                        whishListData != undefined &&
                        whishListData?.length > 0 &&
                        whishListData?.map((product, index) => {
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
                    </div>
                  </div>
                  {whishListData &&
                    whishListData != undefined &&
                    whishListData?.length == 0 && (
                      <>
                        <p className="text-gray-700 text-center ">
                          No WishList To Show
                        </p>

                        <div className="flex justify-center items-center">
                          <img
                            src="/nowishList.jpg"
                            alt="wishList"
                            className="h-64"
                          />
                        </div>
                      </>
                    )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default authRoute(Wishlist);
