import React, { memo } from 'react'
import { FaLock } from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';
import Script from "next/script";
import { useSelector } from 'react-redux';

const PaymentMethod =
    memo(({
        paymentOpen,
        togglePayment,
        selectedPayment,
        handlePaymentChange,
        isPayVerified,
        cartItems
    }) => {
        const { user, userAmount } = useSelector((state) => state?.userState);
  const total = cartItems?.reduce(
    (acc, item) => acc + parseInt(item.userPrice) * parseInt(item.qty),
    0
  );
        return (
            <div
                className={`bg-white rounded relative mt-2 border ${paymentOpen
                    ? ""
                    : "cursor-not-allowed pointer-events-none opacity-50"
                    } `}
            >
                <div className="bg-gray-200">
                    {!paymentOpen && (
                        <button
                            onClick={togglePayment}
                            className=" text-blue-800 absolute top-2 right-5  rounded p-1  "
                        >
                            Change
                        </button>
                    )}
                    <button
                        onClick={togglePayment}
                        className="font-semibold inline-flex items-center gap-2  w-full text-start px-5 py-3"
                    >
                        3.Payment Method
                        <p className="">
                            {isPayVerified && (
                                <MdVerified size={25} className="text-green-600" />
                            )}
                        </p>
                    </button>
                    {isPayVerified && (
                        <p className="text-xs px-8 pb-2">{selectedPayment}</p>
                    )}
                </div>

                {paymentOpen && (
                    <div>
                        <div className="px-3 space-y-3 ">
                            <ul className="flex items-center gap-2 py-2">
                                <input
                                    type="radio"
                                    name="payment"
                                    className="cursor-pointer"
                                    onChange={() =>
                                        handlePaymentChange("Cash On Delivery")
                                    }
                                    checked={selectedPayment === "Cash On Delivery"}
                                />
                                Cash on Delivery
                            </ul>
                            {!cartItems?.length == 0 && (
                                <div className="flex items-center gap-2 py-2 ">
                                    <input
                                        type="radio"
                                        name="payment"
                                        className="cursor-pointer"
                                        onChange={() => {
                                            const totalPrice = cartItems?.reduce(
                                                (acc, item) =>
                                                    acc +
                                                    parseInt(item.finalPrice) *
                                                    parseInt(item.qty),
                                                0
                                            );
                                            handlePaymentChange("Online", totalPrice);
                                        }}
                                        checked={selectedPayment === "Online"}
                                    />
                                    <p className="mx-0 mb-0 gap-2 flex">
                                        <span>Pay Now</span>

                                        <Script
                                            type="text/javascript"
                                            src="https://checkout.razorpay.com/v1/checkout.js"
                                        />
                                        <button
                                            className="bg-orange-400 flex px-2 items-center gap-2 text-white p-1 mb-2 text-xs rounded-sm"
                                            onClick={() => {
                                                const totalPrice = cartItems?.reduce(
                                                    (acc, item) =>
                                                        acc +
                                                        parseInt(item.finalPrice) *
                                                        parseInt(item.qty),
                                                    0
                                                );
                                            }}
                                        >
                                            Rs.
                                            {cartItems
                                                ?.reduce(
                                                    (acc, item) =>
                                                        acc +
                                                        parseInt(item.finalPrice) *
                                                        parseInt(item.qty),
                                                    0
                                                )
                                                .toLocaleString("en-IN")}
                                            <FaLock color="black" />
                                        </button>
                                    </p>
                                </div>
                            )}
                            <div
                                className={`  text-[15px] flex items-center font   
                ${parseFloat(user && userAmount && userAmount) >= total
                                        ? "cursor-pointer"
                                        : "text-gray-300 pointer-events-none cursor-not-allowed"
                                    }`}
                            >
                                <p>
                                    <ul className="flex items-center gap-2 py-2">
                                        <input
                                            type="radio"
                                            name="payment"
                                            className="cursor-pointer"
                                            onChange={() => handlePaymentChange("Wallet")}
                                            checked={selectedPayment === "Wallet"}
                                        />
                                        Use Wallet Amount
                                    </ul>
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        )
    })

export default PaymentMethod
