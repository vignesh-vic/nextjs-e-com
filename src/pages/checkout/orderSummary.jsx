import { ImageUrl } from "@/utils/ImageUrl";
import React, { memo } from "react";

const OrderSummary = memo(
  ({
    data,
    handleQtyChangeCartDecre,
    handleQtyChangeCartIncre,
    i,
    cartItems,
    deleteCartItemsApi,
  }) => {
    return (
      <div className="py-3 relative  border-black " key={data?.id}>
        <div className="flex  justify-around ">
          <img
            src={`${ImageUrl}${data?.images[0]}`}
            className="h-[100px] md:w-[120px]  md:h-[120px] object-cover rounded-md"
            alt=""
          />
          <div className="w-56   ">
            <h1 className="font-semibold capitalize py-1 text-[12px]">
              {data?.productName.slice(0, 45)}...
            </h1>
            <p className="py-1">
              Rs.
              {parseInt(data?.userPrice).toLocaleString("en-IN")}
            </p>
            <div className="md:flex py-1 gap-1 md:gap-5 text-sm md:text-md items-center">
              <p>MRP</p>
              <strike className="text-gray-400">
                Rs.{data?.strikePrice.toLocaleString("en-IN")}
              </strike>
              <p className="bg-orange-200 w-[50px] md:w-[70px] px-1  md:text-md p-1 md:px-2 rounded-sm ">
                {data?.discount}% <span className="text-[10px]">OFF</span>
              </p>
            </div>
            <div className="space-x-4 py-2 font-semibold">
              <button
                className="border border-gray-700 px-2  rounded bg-zinc-300"
                onClick={() =>
                  handleQtyChangeCartDecre(data, parseInt(data?.qty) - 1)
                }
                disabled={parseInt(data?.qty) <= 1}
              >
                -
              </button>
              <span>{data?.qty}</span>
              <button
                className="border border-gray-700 px-2 rounded bg-zinc-300 "
                onClick={() =>
                  handleQtyChangeCartIncre(data, parseInt(data?.qty) + 1)
                }
              >
                +
              </button>
            </div>
          </div>
          <div className="space-y-2 hidden sm:block  ">
            <h1> Expected Delivery</h1>
            <p className="text-red-900 font-semibold">2 days</p>
            <p className="text-red-900">Free Shipping</p>
          </div>
          <p className="hidden sm:block">
            <img
              className="shadow-sm shadow-black border rounded-full h-9 cursor-pointer"
              src="/homePageImages/delete.png"
              alt="DeleteIcon"
              onClick={() => {
                deleteCartItemsApi(data?.id);
              }}
            />
          </p>
        </div>
        <div className="flex justify-between px-2 py-4 sm:hidden">
          <div className="space-y-2  ">
            <h1> Expected Delivery</h1>
            <p className="text-red-900 font-semibold">2 days</p>
            <p className="text-red-900">Free Shipping</p>
          </div>
          <p>
            <img
              className="shadow-sm shadow-black border rounded-full h-9 cursor-pointer"
              src="/homePageImages/delete.png"
              alt="DeleteIcon"
              onClick={() => {
                deleteCartItemsApi(data?.id);
              }}
            />
          </p>
        </div>
        {i !== cartItems?.length - 1 && (
          <div className="absolute bottom-0 left-8 w-[95%] border-b border-black"></div>
        )}
      </div>
    );
  }
);

export default OrderSummary;
