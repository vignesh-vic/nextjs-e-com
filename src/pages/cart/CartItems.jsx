import { FaStar } from "react-icons/fa";
import React, {  useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  applyCoupon,
  getCartSlice,
  isCartToggleLoad,
  removeToCart,
  resetCoupon,
  stockApplyCoupon,
  toggleCartQty,
} from "@/slices/cart/CartItemsSlice";
import { ImageUrl } from "@/utils/ImageUrl";
import Link from "next/link";
import RoundLoader from "@/components/ui/roundLoader";
import { FiStar } from "react-icons/fi";
import "../../components/homePage/heartAni.css";
import axiosHandler from "@/utils/axiosHandler";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { getCartItems, removeCartItem, updateQty } from "@/Api/cartApi.jsx";
import CouponConfetti from "@/utils/CouponConfetti";

const CartItems = () => {
  const { cartItems, couponData, isCartLoading } = useSelector(
    (state) => state.cartItemsState
  );
  const { user } = useSelector((state) => state?.userState);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [applyLoading, setApplyLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [couponCode, setCouponCode] = useState(null);
  const [coupon, setCoupon] = useState({ id: null, coupon: "" });
  const [couponApplied, setCouponApplied] = useState(false)
  const router = useRouter();

  const deleteCartItemsApi = async (id, variantId) => {
    try {
      setIsDeleting(true);
      const data = { stockId: id, userId: user.id, variantId };
      const res = await removeCartItem(data);
      if (res.success == true) {
        dispatch(removeToCart(id));
      }
    } catch (error) {
      console.log("error at deletCart", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleQtyChangeCartIncre = async (product, newQty) => {
    if (product.qty != product.maxQty) {
      try {

        dispatch(toggleCartQty({ id: product.id, value: 1 }));

        if (user) {
          const data = {
            id: product.id,
            qty: newQty,
          };

          const resData = await updateQty(data);
          if (resData.success === false) {
            dispatch(toggleCartQty({ id: product.id, value: -1 }));
          }
        }
      } catch (error) {
        console.log("error at cartQtyChangeIncrement", error);
      }
    } else {
      toast.warning("Oops! You can’t add more of this item.")

    }

  };

  const handleQtyChangeCartDecre = async (product, newQty) => {
    try {
      dispatch(toggleCartQty({ id: product.id, value: -1 }));
      if (user) {
        const data = {
          id: product.id,
          qty: newQty,
        };
        const resData = await updateQty(data);
        if (resData.success === false) {
          dispatch(toggleCartQty({ id: product.id, value: 1 }));
        }
      }
    } catch (error) {
      console.log("error at cartQtyChangeIncrement", error);
    }
  };


  const handleStockCoupon = async (data) => {
    if (!coupon) {
      toast.warning("Please Enter Coupon code!");
      return;
    }

    setLoading(true);
    try {
      const res = await axiosHandler.get(
        "/particular_coupon?couponCode=" +
        coupon.coupon +
        "&&stockId=" +
        data.stockId
      );

      if (res?.data?.success == true) {
        dispatch(stockApplyCoupon(res?.data?.data));

        toast.success("Coupon Applied!");
      } else {
        toast.warning(res?.data?.message);
      }
    } catch (error) {
      console.log("error at stockCoupon", error);
    } finally {
      setCoupon("");
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!couponCode) {
      toast.warning("Please Enter Promo code!");
      return;
    }
    setApplyLoading(true);
    try {
      const total = cartItems?.reduce(
        (acc, item) => acc + parseInt(item?.userPrice) * parseInt(item?.qty),
        0
      );

      const res = await axiosHandler.get(
        "/global_coupon?couponCode=" + couponCode + "&&total=" + total + "&userId=" + user.id
      );
      if (res?.data?.success == false) {
        toast.warning(res?.data?.message);
      } else {
        setCouponCode("");
        setCouponApplied(true)
        toast.success("Coupon Applied!");
        getCartItemsApi()
      }
      dispatch(applyCoupon(res?.data?.data));
    } catch (error) {
      console.log("error at ApplyCoupon", error);
    } finally {
      setApplyLoading(false);
    }
  };

  const getCartItemsApi = async () => {
    dispatch(isCartToggleLoad(true))
    const storedData = localStorage.getItem("user");
    const localData = JSON.parse(storedData)
    if (localData) {
      const res = await getCartItems(localData.id || null)
      if (res) {
        dispatch(getCartSlice(res?.data))
      }
      dispatch(isCartToggleLoad(false))
    } else {
      dispatch(isCartToggleLoad(false))
    }
  }


  const handleCouponChange = (id, value) => {
    setCoupon({ id, coupon: value });
  };

  const onRemove = () => {
    dispatch(resetCoupon())
  }


  return (
    <>
      {
        couponApplied && <CouponConfetti />
      }
      {isCartLoading ? (
        <RoundLoader />
      ) : (
          <div className="bg-white min-h-[100vh] py-6 px-3 md:px-10 space-y-6">
          {!isCartLoading && cartItems?.length == 0 && (
            <>
              <div className="flex justify-center items-center">
                <img src="/empty-cart.png" alt="cart" className="h-56" />
              </div>
              <div className="text-center">
                <p className="text-center text-xl "> No cart items to show </p>

                <Link href={"/"} className=" text-blue-500 underline text-xl ">
                  Shop today’s deals
                </Link>
              </div>
            </>
          )}

          {!isCartLoading && cartItems?.length > 0 && (
            <div className="md:flex  gap-x-8">
              <div className="md:w-[65%] space-y-3">
                <h1 className="font-semibold text-xl font-sans">Cart Items</h1>

                {cartItems?.length > 0 &&
                  cartItems
                    .slice()
                    ?.sort(
                      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
                    )
                    ?.map((data, i) => (
                      <div className="w-[100%] flex">
                        <div
                          key={i}
                          className={`py-5 ${isDeleting
                            ? "opacity-50 cursor-not-allowed pointer-events-none"
                            : ""
                            } rounded-md md:px-4 w-[100%] border cursor-pointer   border-gray-400`}

                        >
                          <div className={`flex`}>
                            <div>
                              <div>
                                {data &&
                                  data.images &&
                                  data.images.length > 0 && (
                                    <img
                                      src={`${ImageUrl}${data?.images[0]}`}
                                      className="h-[150px]   w-[120px] object-contain rounded-sm"
                                      alt="productImage"
                                      onClick={() =>
                                        router.push(
                                          `/product/${data?.stockId}?variantId=${data?.variantId}`
                                        )
                                      }
                                    />
                                  )}
                              </div>
                              <div className="flex md:flex-none space-x-4 px-3 py-2 font-semibold">
                                <button
                                  className="border border-gray-700 px-2  rounded cursor-pointer bg-zinc-300"
                                  onClick={() =>
                                    handleQtyChangeCartDecre(
                                      data,
                                      parseInt(data?.qty) - 1
                                    )
                                  }
                                  disabled={parseInt(data?.qty) <= 1}
                                >
                                  -
                                </button>
                                <span>{data?.qty}</span>
                                <button
                                  className="border border-gray-700 px-2 cursor-pointer rounded bg-zinc-300 "
                                  onClick={() =>
                                    handleQtyChangeCartIncre(
                                      data,
                                      parseInt(data?.qty) + 1
                                    )
                                  }
                                >
                                  +
                                </button>
                              </div>
                            </div>
                            <div className="font-sans px-5 md:px-8  text-lg flex-1 ">
                              <div className="flex justify-between">
                                <div>
                                  <p className="text-[15px] capitalize w-[100px] hover:text-orange-500 md:w-full md:text-lg font-semibold" onClick={() =>
                                    router.push(
                                      `/product/${data?.stockId}?variantId=${data?.variantId}`
                                    )
                                  }>
                                    {data?.productName?.slice(0, 25)}
                                  </p>

                                  <div className="flex items-center space-x-1 py-2">
                                    {/* Ratings */}

                                    <div className="flex items-center space-x-1  mt-1">
                                      {Array.from({
                                        length: data?.rating,
                                      })?.map((_, index) => (
                                        <FaStar
                                          key={index}
                                          color="orange"
                                          size={20}
                                        />
                                      ))}
                                      {Array.from({
                                        length: 5 - parseInt(data?.rating),
                                      })?.map((_, index) => (
                                        <FiStar
                                          color="orange"
                                          key={index}
                                          size={20}
                                        />
                                      ))}
                                      {data?.reviews?.length > 0 && (
                                        <span className="text-xs text-gray-500 ml-1">
                                          ({data?.reviews})
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>

                              </div>
                              <div className="space-y-2 py-2 md:items-center md:flex md:space-x-5">
                                <span className=" text-sm">
                                  MRP:{" "}
                                  <span className="line-through text-gray-500 ">
                                    Rs.
                                    {data?.strikePrice.toLocaleString("en-IN")}
                                  </span>
                                </span>

                                <p className="font-semibold">
                                  Rs.
                                  {parseInt(data?.finalPrice)?.toLocaleString(
                                    "en-IN"
                                  )}
                                </p>

                                <p className="border border-zinc-950 px-2 py-1 text-[12px] w-[150px] md:w-[180px] text-blue-900 md:text-sm ">
                                  Shipping Charge: Rs.{data?.shipPrice}
                                </p>
                              </div>
                              {data?.isCouponApplied == true && (
                                <span className="text-xs text-blue-900 font-semibold">
                                  You've got a deal! ₹{data?.couponPrice?.toLocaleString(
                                    "en-IN"
                                  )} saved using this coupon
                                </span>
                              )}
                            </div>
                          </div>

                          {/* {data?.couponCode !== "NA" &&
                            data?.couponCode !== null &&
                            stockCoupon?.couponCode != data?.couponCode && (
                              <div className="flex justify-end gap-2  ">
                                <div className=" flex items-center shadow-md rounded-md px-5  border-gray-400 border-2 border-dotted ">
                                  <input
                                    placeholder="Enter Coupon "
                                    value={
                                      coupon.id === data?.id
                                        ? coupon.coupon
                                        : ""
                                    }
                                    onChange={(e) =>
                                      handleCouponChange(
                                        data?.id,
                                        e.target.value
                                      )
                                    }
                                    className="text-sm outline-none rounded-sm   "
                                  />
                                </div>
                                <div className=" flex gap-1 overflow-hidden  font-sans ">
                                  <div className="relative mx-auto z-10 cursor-pointer  overflow-hidden rounded-xl border-gray-400 border   p-[1.5px] ">
                                    <div className="relative bg-orange-400 z-20 flex w-full justify-end shadow-md  rounded-[0.60rem]  hover:shadow-md p-0.5 ">
                                      <button
                                        className="text-white   text-[12px] px-2  rounded-sm"
                                        onClick={() =>
                                          handleStockCoupon(
                                            data,
                                            coupon[data?.id]
                                          )
                                        }
                                      >
                                        Apply
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )} */}
                        </div>
                        <div
                          className={`flex gap-x-3   relative right-14 top-5 ${isDeleting ? "cursor-not-allowed" : ""
                            }`}
                        >
                          <img
                            className="shadow-sm shadow-black border rounded-full h-9 cursor-pointer"
                            src="/homePageImages/delete.png"
                            alt="DeleteIcon"
                            onClick={() => {
                              deleteCartItemsApi(
                                data?.id,
                                data?.variantId
                              );
                            }}
                          />
                        </div>
                      </div>
                    ))}
              </div>
              {cartItems?.length != 0 && (
                <div className="space-y-3 ">
                  <h1 className="font-sans font-semibold text-xl mt-3 md:mt-0">
                    Order Summary
                  </h1>
                  <div className="space-y-4 ">
                    <div className="space-x-3 flex md:flex-none">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Promo code"
                        className="outline-none border border-slate-400 px-3 md:px-10 py-3 rounded-md"
                      />
                      <button
                          className=' bg-orange-400 text-white px-6 py-3 rounded-md font-bold'
                        onClick={() => handleApply()}
                      >
                        {applyLoading ? (
                          <div className="w-full h-full flex items-center px-4">
                            <div className="w-4 h-4 border-2 border-t-2 border-white  border-t-transparent rounded-full animate-spin"></div>
                          </div>
                        ) : (
                          "Apply"
                        )}
                      </button>
                    </div>
                    <div className="bg-white border border-gray-400 rounded-md space-y-4 py-8 px-8 font-sans font-normal text-lg">
                      <p className="flex justify-between">
                        Subtotal (
                        {cartItems &&
                          cartItems.length > 0 &&
                          cartItems?.reduce(
                            (acc, item) => acc + parseInt(item?.qty),
                            0
                          )}
                        )
                        <span className="">
                          Rs.
                          {cartItems
                            ?.reduce(
                              (acc, item) =>
                                acc +
                                parseInt(item.finalPrice) * parseInt(item.qty),
                              0
                            )
                            .toLocaleString("en-IN")}
                        </span>
                      </p>
                      {/* <div className="flex justify-between">
                        Promo Code
                        {couponData &&
                          <div className="relative flex items-center gap-2 p-1 border rounded-md bg-gray-100">
                            {couponData?.valueType === "percentage" ? (
                              <span className="text-red-600">-{couponData?.value}%</span>
                            ) : (
                              <span className="text-violet-600">Rs.{couponData?.value}</span>
                            )}

                            <button
                              onClick={onRemove}
                              className="absolute -top-1 -right-2  transform translate-x-1 -translate-y-1 p-1 rounded-full bg-gray-300 hover:bg-gray-400"
                            >
                              <AiOutlineClose className="text-gray-700" size={12} />
                            </button>
                          </div>
                        }
                      </div> */}
                      <p className="flex justify-between">
                        Shipping Charges{" "}
                        <span className="text-green-600">Free</span>
                      </p>
                      <p className="flex justify-between">
                        Order Total
                        <span>
                          Rs.{" "}
                          {Math.round(
                            cartItems?.reduce(
                              (acc, item) =>
                                acc +
                                parseInt(item?.finalPrice) * parseInt(item?.qty),
                              0
                            ) 
                           
                          ).toLocaleString("en-IN")}
                        </span>
                      </p>
                      <div className="flex justify-center ">
                        <Link
                          href={"/checkout/Order"}
                          className="py-2 px-4 border-2 border-orange-400 rounded-md font-normal hover:bg-orange-400 hover:text-white hover:shadow-lg"
                        >
                          Proceed To Checkout
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default CartItems;
