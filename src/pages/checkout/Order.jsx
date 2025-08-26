import React, { useEffect, useState } from "react";
import { BiSolidEdit } from "react-icons/bi";
import Drawer from "@/layouts/Drawer";
import { deleteAddressApi, getAddress } from "@/Api/AddressApi";
import { useDispatch, useSelector } from "react-redux";
import {
  setAddress,
  deleteAddressSlice,
  editAddress,
} from "@/slices/AddressSlice";
import {
  removeToCart,
  resetCart,
  resetCoupon,
  toggleCartQty,
} from "@/slices/cart/CartItemsSlice";
import { MdDelete } from "react-icons/md";
import { MdVerified } from "react-icons/md";
import RoundLoader from "@/components/ui/roundLoader";
import { createOrderApi } from "@/Api/OrderApi";
import { toast } from "react-toastify";
import PopUpModel from "@/layouts/PopUpModel ";
import HoverBanner from "@/layouts/HoverBanner";
import authRoute from "@/authentication/authRoute";
import { removeCartItem, updateQty } from "@/Api/cartApi";
import Script from "next/script";
import OrderSummary from "./orderSummary";
import PaymentMethod from "./paymentMethod";
import OrderPlacedAddress from "@/components/checkoutComponents/orderPlacedAddress";

const Order = () => {
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [clicker, SetClicker] = useState(false);
  const [clicker1, SetClicker1] = useState(false);
  const [clicker2, SetClicker2] = useState(false);
  const [wallet, setWallet] = useState(false);
  const [thankyou, setThankyou] = useState(false);
  const [editId, setEditId] = useState(null);
  const [addressData, setAddressData] = useState({
    fullName: "",
    phoneNumber: "",
    street: "",
    landMark: "",
    city: "",
    state: "",
    country: "",
    pinCode: "",
  });
  const [validationErrors, setValidationErrors] = useState({});

  const { user, userAmount } = useSelector((state) => state?.userState);
  const { getAddressState, loading } = useSelector(
    (state) => state?.addressState || ""
  );

  const { cartItems, couponData, stockCoupon } = useSelector(
    (state) => state?.cartItemsState || ""
  );
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isVerified, setIsVerified] = useState(false);
  const [isPayVerified, setPayVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("");
  const [payId, setPayId] = useState(null);
  const [isDelete, setIsdelete] = useState(false);
  const [addressOk, setAddressOk] = useState(false);
  const [isAdd, setIsAdd] = useState(true);
  const [itemVerified, setItemVerified] = useState(false);
  const [itemOk, setItemOk] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [addDeleteId, setAddDeleteId] = useState(null);
  const [Isloading, setIsloading] = useState(false);
  const [addressLod, setAddressLod] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const toggleDrawer = () => {
    setDrawerOpen(!isDrawerOpen);
    setValidationErrors("");
  };

  const handleAddressChange = (value) => {
    setSelectedAddress(value);
    toggleClicker1();
  };

  const handlePaymentChange = (value, totalPrice) => {
    if (value == "Online") {
      <Script
        type="text/javascript"
        src="https://checkout.razorpay.com/v1/checkout.js"
      />;
      newOrder(totalPrice);
    }
    setSelectedPayment(value);
    togglePayment();
    setPayVerified(true);
    toggleClicker2();
  };

  const getAddressApi = async () => {
    setAddressLod(true);
    const storedData = localStorage.getItem("user");
    const localData = JSON.parse(storedData);
    try {
      if (localData) {
        const res = await getAddress(localData.id);
        dispatch(setAddress(res?.data));
        setSelectedAddress(res?.data[0]);
      }
    } catch (error) {
      console.log("error at getAddressApi", error);
    } finally {
      setAddressLod(false);
    }
  };

  useEffect(() => {
    getAddressApi();
  }, []);

  const togglePayment = () => {
    SetClicker(!clicker);
  };

  const toggleClicker1 = () => {
    SetClicker1(!clicker1);
  };

  const toggleClicker2 = () => {
    SetClicker2(!clicker2);
  };

  const toggleCenter = () => {
    setWallet(!wallet);
  };

  const toggleThankyou = () => {
    setThankyou(!thankyou);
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
      toast.warning("Oops! You can’t add more of this item.");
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

  const onClose = () => {
    setIsOpen(!isOpen);
  };

  const deleteAddress = async (id) => {
    setAddDeleteId(id);
    setIsOpen(true);
  };

  const deleteCartItemsApi = async (id) => {
    try {
      setIsdelete(true);
      const data = { stockId: id, userId: user.id };
      await removeCartItem(data);
      dispatch(removeToCart(id));
    } catch (error) {
      console.log("error at deleteCart", error);
    } finally {
      setIsdelete(false);
    }
  };

  const placeNewOrder = async (data) => {
    setIsLoading(true);
    const storedData = localStorage.getItem("user");
    const localData = JSON.parse(storedData);
    if (cartItems?.length === 0) {
      setIsLoading(false);
      return;
    }

    if (!selectedAddress) {
      toast.warning("please select Address!");
      setIsLoading(false);
      return;
    }

    if (!selectedPayment && !data) {
      toast.warning("please select payment Method");
      setIsLoading(false);
      return;
    }

    const payloadData = {
      userId: `${localData.id}`,
      items: cartItems,
      username: localData.userName,
      phone: selectedAddress.mobile,
      addressData: selectedAddress,
      addressId: `${selectedAddress?.id}`,
      payMode: data ? "Online" : selectedPayment,
      paydata: data,
      pincode: selectedAddress?.pincode,
      total: `${cartItems?.reduce(
        (acc, item) => acc + parseInt(item?.finalPrice) * parseInt(item?.qty),
        0
      )}`,
      couponData: couponData,
      couponCode: couponData?.couponCode,
      couponCost: couponData?.value,
      stockCoupon: stockCoupon || null,
      status: "Confirmed",
    };

    try {
      if (localData) {
        const res = await createOrderApi(payloadData);
        if (res?.data) {
          dispatch(resetCart());
          dispatch(resetCoupon());
          toggleThankyou();
        }
      }
    } catch (error) {
      console.log("error at newOrder", error);
    } finally {
      setIsLoading(false);
      dispatch(resetCart());
    }
  };

  const total = cartItems?.reduce(
    (acc, item) => acc + parseInt(item.userPrice) * parseInt(item.qty),
    0
  );

  const newOrder = async (payload) => {
    try {
      if (user) {
        const res = await fetch("/api/createOrder", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount: payload * 100, phone: user.phone }),
        });

        const data = await res.json();

        setPayId(data?.id);

        const paymentData = {
          key: process.env.RAZORPAY_KEY_ID,
          order_id: data.id,
          prefill: {
            contact: user.phone,
          },
          handler: async function (response) {
            const res = await fetch("/api/verifyOrder", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                phone: user.phone,
              }),
            });
            const data = await res.json();
            if (data.isOk) {
              new Promise((resolve) => {
                setSelectedPayment("online");
                resolve();
              }).then(() => {
                placeNewOrder(response);
              });
            } else {
              setSelectedPayment("");
              alert("Payment failed");
            }
          },

          modal: {
            ondismiss: function () {
              setSelectedPayment("");
            },
          },
        };

        const payment = new window.Razorpay(paymentData);
        payment.open();
      }
    } catch (error) {
      console.log("createOrder paymentGatway", error);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      setWallet(false);
    }
  };

  const handleEdit = (data) => {
    setEditId(data?.id);
    setAddressData({
      fullName: data?.name,
      phoneNumber: data?.mobile,
      street: data?.line1,
      landMark: data?.landmark,
      city: data?.city,
      state: data?.state,
      country: data?.country,
      pinCode: data?.pincode,
    });
    toggleDrawer();
  };

  const handleAdd = () => {
    setAddressData({
      fullName: "",
      phoneNumber: "",
      street: "",
      landMark: "",
      city: "",
      state: "",
      country: "",
      pinCode: "",
    });
    setEditId(null);

    toggleDrawer();
  };

  const handleAddressOK = () => {
    if (!selectedAddress) {
      toast.warning("please select Address!");
      setIsLoading(false);
      return;
    }
    setIsVerified(true);
    setAddressOk(true);
    setIsAdd(false);
    setItemOk(true);
  };

  const handleContine = () => {
    setItemVerified(true);
    setItemOk(false);
    setPaymentOpen(true);
  };

  const AddDeleteConfirm = async () => {
    setIsloading(true);
    try {
      await deleteAddressApi(addDeleteId);
      const filterData = getAddressState?.filter(
        (data) => data?.id !== addDeleteId
      );
      dispatch(deleteAddressSlice(filterData));
    } catch (error) {
      console.log("error at getAddress", error);
    } finally {
      setIsOpen(false);
      setIsloading(false);
    }
  };

  return (
    <>
      <div className=" bg-white ">
        <div className="flex  flex-col-reverse md:flex-row mx-5 justify-around py-5  gap-3">
          {isLoading ? (
            <RoundLoader />
          ) : (
            <div className="md:flex-1 py-1">
              <h1 className="font-bold py-2">Checkout</h1>
              {/*Delivery Section*/}
              <div className=" relative  rounded  mt-2 border">
                {isAdd ? (
                  <button
                    onClick={handleAdd}
                    className="bg-blue-950 text-xs  md:text-md text-white absolute rounded p-1 top-2 right-5"
                  >
                    Add Address
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setIsAdd(!isAdd);
                      setItemOk(false);
                      setPaymentOpen(false);
                      setAddressOk(false), setIsVerified(false);
                    }}
                    className=" text-blue-800 absolute top-1 right-5  rounded p-1  "
                  >
                    Change
                  </button>
                )}
                <div className="bg-gray-200">
                  <button
                    onClick={toggleClicker1}
                    className="  font-semibold inline-flex items-center gap-2 p-3 w-full text-start px-5 rounded "
                  >
                    1.Delivery
                    <p className="">
                      {isVerified && (
                        <MdVerified size={25} className="text-green-600" />
                      )}
                    </p>
                  </button>
                  {selectedAddress && (
                    <p className="text-xs px-8 pb-2">
                      {selectedAddress?.name}, {selectedAddress?.mobile},{" "}
                      {selectedAddress?.line1} {selectedAddress?.country}-
                      {selectedAddress?.pincode}
                    </p>
                  )}
                </div>

                {isAdd && (
                  <div>
                    <div className="mx-1  ">
                      <div className=" items-center space-y-2 gap-2 py-2 px-3 ">
                        {loading || addressLod ? (
                          // Skeleton Loader
                          <div className="animate-pulse space-y-4">
                            <div className="h-6 bg-gray-300 rounded w-1/4"></div>
                            <div className="h-6 bg-gray-300 rounded w-3/4"></div>
                            <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                            <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                          </div>
                        ) : (
                          getAddressState?.map((data) => (
                            <div
                              key={data?.id}
                              className=" relative border-b p-2  border-gray-300"
                            >
                              <div className="flex items-center justify-between gap-2 font-bold">
                                <div className="flex gap-2 items-center">
                                  <input
                                    type="radio"
                                    name="address"
                                    className="cursor-pointer"
                                    checked={selectedAddress?.id === data?.id}
                                    onChange={() => handleAddressChange(data)}
                                  />
                                  <p className="text-black">{data?.name}</p>
                                </div>
                                <div className="flex justify-end gap-3 items-center ">
                                  <div
                                    onClick={() => handleEdit(data)}
                                    className="cursor-pointer"
                                  >
                                    <p className="text-right  flex  font-semibold gap-1 ">
                                      <BiSolidEdit className="text-[20px] " />
                                      Edit
                                    </p>
                                  </div>
                                  <p>
                                    <MdDelete
                                      className="text-red-500 cursor-pointer"
                                      onClick={() => {
                                        deleteAddress(data?.id);
                                      }}
                                    />
                                  </p>
                                </div>
                              </div>
                              <p className=" px-6">{data?.mobile}</p>
                              <p className="text-sm md:text-md px-6 md:w-[500px]">
                                {data?.line1},{data?.state},{data?.country}-
                                {data?.pincode}
                              </p>
                            </div>
                          ))
                        )}
                        {getAddressState?.length == 0 &&
                        !addressLod &&
                        !isLoading &&
                        !loading ? (
                          <p>Please Add Address</p>
                        ) : null}
                        {!getAddressState?.length == 0 &&
                          !addressLod &&
                          !isLoading &&
                          !loading && (
                            <button
                              className="bg-orange-500 px-2 py-1 rounded-sm text-white"
                              onClick={handleAddressOK}
                            >
                              Delivery Here
                            </button>
                          )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {/* Order Summary Section*/}
              <div
                className={`border ${
                  addressOk
                    ? " "
                    : "cursor-not-allowed pointer-events-none opacity-50"
                } border-slate-300 mt-2 ${isDelete ? "opacity-[50%]" : ""}`}
              >
                <h1 className=" bg-gray-200 relative  px-5 py-2 rounded-r-sm rounded-l-sm cursor-pointer ">
                  {!itemOk && (
                    <button
                      onClick={() => {
                        setItemOk(!itemOk);
                        setItemOk(true), setPaymentOpen(false);
                        setItemVerified(false);
                      }}
                      className=" text-blue-800 absolute top-1 right-5  rounded p-1  "
                    >
                      Change
                    </button>
                  )}
                  <div className="flex gap-2">
                    <p className=" font-semibold">2.Order Summary</p>
                    <p className="">
                      {itemVerified && (
                        <MdVerified size={25} className="text-green-600" />
                      )}
                    </p>
                  </div>
                </h1>
                {itemOk && (
                  <div>
                    {cartItems &&
                      cartItems != undefined &&
                      cartItems?.length > 0 &&
                      cartItems
                        .slice()
                        ?.sort(
                          (a, b) =>
                            new Date(b.createdAt) - new Date(a.createdAt)
                        )
                        ?.map((data, i) => (
                          <OrderSummary
                            data={data}
                            handleQtyChangeCartDecre={handleQtyChangeCartDecre}
                            handleQtyChangeCartIncre={handleQtyChangeCartIncre}
                            i={i}
                            deleteCartItemsApi={deleteCartItemsApi}
                            cartItems={cartItems}
                          />
                        ))}

                    <div className="flex py-3 justify-between px-3  border slate-300">
                      <p className="w-[40%]">
                        By placing your order, you agree to Zetbazar privacy
                        policy and terms of conditions.
                      </p>
                      <div>
                        {cartItems?.length == 0 ? (
                          <div>No Products To Show!</div>
                        ) : (
                          <button
                            onClick={handleContine}
                            className="py-1 px-6 text-white  rounded-md bg-orange-500"
                          >
                            Continue
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/*Payment Section*/}
              <PaymentMethod
                paymentOpen={paymentOpen}
                togglePayment={togglePayment}
                selectedPayment={selectedPayment}
                handlePaymentChange={handlePaymentChange}
                cartItems={cartItems}
                isPayVerified={isPayVerified}
                toggleDrawer={toggleDrawer}
              />
              {paymentOpen && (
                <button
                  onClick={() => placeNewOrder()}
                  className="py-2 m-4 px-8 text-white  rounded-md bg-orange-500"
                >
                  Place Your Order
                </button>
              )}
            </div>
          )}
          {thankyou && (
            <div className="fixed inset-0 flex justify-center items-center bg-opacity-50 bg-black z-50 ">
              <div>
                <HoverBanner />
              </div>
            </div>
          )}

          {/*Order Summary Section*/}
          {!isLoading && (
            <div className="md:w-[30%] py-3">
              <h1 className="font-bold py-1">Order Summary</h1>
              <div className="border mt-2 border-black rounded-md p-3">
                <p className="flex justify-between py-2 text-black">
                  Subtotal (
                  {cartItems?.reduce(
                    (acc, item) => acc + parseInt(item.qty),
                    0
                  )}
                  )
                  <span className="">
                    Rs.
                    {cartItems
                      ?.reduce(
                        (acc, item) =>
                          acc + parseInt(item.userPrice) * parseInt(item.qty),
                        0
                      )
                      .toLocaleString("en-IN")}
                  </span>
                </p>
                <p className="flex justify-between py-2">
                  Shipping Charge <span className="text-green-600">Free</span>
                </p>
                <p className="flex justify-between py-2 font-semibold">
                  Other Total
                  <span className="font-semibold">
                    Rs.
                    {cartItems
                      ?.reduce(
                        (acc, item) =>
                          acc + parseInt(item.finalPrice) * parseInt(item.qty),
                        0
                      )
                      .toLocaleString("en-IN")}
                  </span>
                </p>
              </div>
              <div
                className={`p-1 text-[15px] flex items-center font font-semibold  
                ${
                  parseFloat(
                    user && user?.walletAmount && user?.walletAmount
                  ) >= total
                    ? "text-[purple] cursor-pointer"
                    : "text-gray-300 cursor-not-allowed pointer-events-none"
                }`}
              >
                <p onClick={toggleCenter}>View Wallet Amount</p>
              </div>

              {wallet && (
                <div
                  className="fixed inset-0 z-50 bg-black flex items-center justify-center bg-opacity-50"
                  role="dialog"
                  aria-modal="true"
                  onClick={handleOverlayClick}
                >
                  <div
                    className="bg-white w-[450px] text-black space-y-3 rounded-md px-10 py-7"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="text-center font-bold space-y-3">
                      <h1 className="text-lg"> Available Wallet Amount</h1>
                      <button className="bg-orange-200 border-2 border-orange-400 rounded-full px-3 py-2">
                        Rs. {user && userAmount && userAmount}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="mx-5 mb-4">
          <h1 className="font-bold mt-5">
            Need Help?
            <span className="p-3 text-[12px] font-medium"></span>
          </h1>
          <p className="mt-5 ">
            When your order is placed, we ll send you an e mail message
            acknowledging receipt of your order. If you choose to pay using an
            electronic payment method (credit card, debit card or net banking),
            you will be directed to your bank s website to complete your
            payment. Your contract to purchase an item will not be complete
            until we receive your electronic payment and dispatch your item. If
            you choose to pay using Cash on Delivery (COD), you can pay using
            cash/card/net banking when you receive your item. See Zetbazer
            Return Policy
          </p>
        </div>

        <Drawer isOpen={isDrawerOpen} onClose={toggleDrawer}>
          <OrderPlacedAddress
            setIsLoading={setIsLoading}
            setSelectedAddress={setSelectedAddress}
            editId={editId}
            addressData={addressData}
            setAddressData={setAddressData}
            validationErrors={validationErrors}
            setValidationErrors={setValidationErrors}
            toggleDrawer={toggleDrawer}
            editAddress={editAddress}
          />
        </Drawer>
        <PopUpModel isOpen={isOpen} onClose={onClose}>
          <div className=" ">
            <div className="p-5">
              <h2 className="text-md font-semibold text-gray-600">
                Do you want to delete this address?
              </h2>
            </div>
            <div className="flex p-5 justify-end mt-4 space-x-2">
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-600 bg-gray-200 rounded-md hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={AddDeleteConfirm}
                className="px-4 py-2 text-white - bg-orange-400 rounded-md hover:bg-orange-500 transition"
              >
                {Isloading ? (
                  <div className="w-5 h-5 border-2 border-t-2 border-white  border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  "Delete"
                )}
              </button>
            </div>
          </div>
        </PopUpModel>
      </div>
    </>
  );
};

export default authRoute(Order);
