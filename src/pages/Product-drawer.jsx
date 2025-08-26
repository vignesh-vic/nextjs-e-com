import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { FaShareSquare } from "react-icons/fa";
import { IoMdGitCompare } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";

const Product = () => {
  const [count, Setcount] = useState(1);
  const [isOpen, setIsOpen] = useState(false);


  function increment() {
    Setcount(count + 1);
  }
  function decrement() {
    Setcount(count - 1);
  }

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="bg-white space-y-10">
      <div className="bg-white relative  flex  mx-5 gap-10">
        <div className="flex ">
          <div>
            <div className="text-black py-5">
              <p> Home / Electronics & Mobiles / Mobile Phones / Iphone 15 Pro Max</p>
            </div>
            <div className="flex gap-x-10">
              <div className="space-y-5">
                <img
                  src="/iphone.png"
                  className="border-2 border-orange-300 rounded-md p-2 object-contain  h-[80px] w-[90px]"
                  alt=""
                />
                <img
                  src="/iphone.png"
                  className="border border-black rounded-md p-2 object-contain h-[80px] w-[90px]"
                  alt=""
                />
                <img
                  src="/iphone.png"
                  className="border border-black rounded-md p-2 object-contain h-[80px] w-[90px]"
                  alt=""
                />
                <img
                  src="/iphone.png"
                  className="border border-black rounded-md p-2 object-contain h-[80px] w-[90px]"
                  alt=""
                />
              </div>
              <div className=" flex relative">
                <img
                  src="/iphone.png"
                  className="border-2 border-black rounded-md  object-contain px-14 py-8"
                  alt=""
                />
                <FaHeart className="absolute top-5 right-5 text-2xl text-black" />
              </div>
            </div>
            <div className="py-5 flex gap-x-5 justify-between ">
              <div className="flex-1 bg-orange-400 rounded-md text-[20px]  text-white py-3 text-center font-semibold cursor-pointer" onClick={toggleDrawer}>
                <button  >
                  {
                    isOpen ? `VIEW CART ` : `ADD TO CART `
                  }
                </button>
              </div>
              <div className="flex border-2 border-black text-black items-center gap-x-3 px-6 rounded-md text-[20px] ">
                <button onClick={decrement}>-</button>
                <span>{count}</span>
                <button onClick={increment}>+</button>
              </div>
            </div>
            <div className="text-black flex items-center text-[18px] gap-x-10 py-2">
              <div className="gap-x-3 flex items-center ">
                <IoMdGitCompare className="text-gray-400" />
                <span> Compare</span>
              </div>
              <div className="gap-x-3 flex items-center">
                <FaShareSquare className="text-gray-400" />
                <span> Share</span>
              </div>
            </div>
          </div>
        </div>

        <div className="py-14 text-black items-center space-y-4">
          <h1 className=" text-2xl font-bold font-poppins">
            iPhone 15 Pro Max - White Titanium
          </h1>
          <div className="space-y-5">
            <div className="flex items-center gap-x-0.5 text-black ">
              <FaStar className="text-orange-400" />
              <FaStar className="text-orange-400" />
              <FaStar className="text-orange-400" />
              <FaStar className="text-orange-400" />
              <FaRegStar className=" text-orange-400" />
              <span className="font-semibold">(125)</span>
            </div>
            <div className="flex gap-x-5 items-center">
              <h1 className="font-bold text-2xl"> Rs.1,70,000.00</h1>
              <span className="bg-orange-200 font-semibold py-1 px-2"> 30% OFF</span>
              <div className="flex gap-x-2 font-semibold border-2 border-black p-1 text-[15px] rounded-sm">
                <p className=" border-black text-blue-600">Shipping Charge: </p>
                <span>Rs.250</span>
              </div>
            </div>
            <div className="flex gap-x-3 text-[12px] ">
              <p className="font-semibold ">MRP:</p>
              <p className="text-gray-400 line-through"> Rs.1,00,000</p>
            </div>
            <div className="flex gap-x-1 items-center">
              <p className="font-semibold text-gray-400 text-[18px]">
                {" "}
                Storage:{" "}
              </p>
              <p className="text-[18px] font-bold"> 256 GB</p>
            </div>
            <div className="space-x-3 text-[12px] ">
              <button className="border-2 border-orange-400 px-2 py-1  font-semibold rounded-md">
                256 GB
              </button>
              <button className="border-2 border-gray-500 px-2 py-1 font-semibold rounded-md">
                512 GB
              </button>
              <button className="border-2 border-gray-500 px-2 py-1 font-semibold rounded-md">
                1 TB
              </button>
            </div>
            <div className="flex gap-x-1 items-center">
              <p className="font-semibold text-gray-500 text-[15px]">
                Color:
              </p>
              <p className="text-[18px] font-bold"> White Titanium</p>
            </div>
            <div className="flex gap-x-5">
              <div className="bg-slate-500 h-[35px] w-[35px] rounded-full"></div>
              <div className="bg-red-400 h-[35px] w-[35px] rounded-full"></div>
              <div className="bg-black h-[35px] w-[35px] rounded-full"></div>
              <div className="bg-gray-200 h-[40px] w-[40px] rounded-full border-4 border-orange-300"></div>
            </div>
            <div className="border-2 border-dashed flex  w-[35%] justify-between py-1 px-2 items-center bg-blue-100 border-blue-800 rounded-md ">
              <img
                src="/percentage-circle.png "
                className="object-contain w-8"
                alt=""
              />
              <div className="flex flex-col">
                <span className="font-semibold text-[10px]">Extra 20% Off</span>
                <span className="font-bold text-[15px]">CODE: ABCD12</span>
              </div>
              <img src="/move.png " className="object-contain w-6" alt="" />
            </div>
            <div className="flex gap-x-16 items-center  text-[18px]">
              <div className="">
                <img src="/campare.png" className="w-10 mx-auto" alt="" />
                <span className="text-[15px]">Easy Replacement</span>
              </div>
              <div>
                <img src="/quickshiping.png" className="w-10 mx-auto" alt="" />
                <span className="text-[15px]">Quick Shipping</span>
              </div>
              <div className="text-[15px]">
                <img src="/SafeShopping.png" className="w-10 mx-auto" alt="" />
                <span>Safe Shopping</span>
              </div>
              <div className="">
                <img src="/safepayments.png" className="w-8 mx-auto" alt="" />
                <span className="text-[15px]"> Safe Payments</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>

        {isOpen && (<div className="fixed inset-0 bg-black bg-opacity-40" onClick={toggleDrawer}></div>)}

        <div
          className={`fixed inset-y-0 right-0 transform ${isOpen ? 'translate-x-0 overflow-hidden' : 'translate-x-full'
            } transition-transform duration-300 ease-in-out bg-white w-[35%] shadow-lg p-4`}
        >
          <div className="  overflow-y-scroll max-h-[780px] ">
            <div className="py-7 px-3 space-y-5 ">
              <div className="flex gap-x-5 ">
                <div>
                  <img src="/iphone.png" width={100} alt="" />
                </div>
                <div className="space-y-3">
                  <h1 className="  font-bold font-poppins text-[20px]">
                    iPhone 15 Pro Max - White Titanium
                  </h1>
                  <div className="flex items-center gap-x-0.5 text-black ">
                    <FaStar className="text-orange-400" />
                    <FaStar className="text-orange-400" />
                    <FaStar className="text-orange-400" />
                    <FaStar className="text-orange-400" />
                    <FaRegStar className=" text-orange-400" />
                    <span className="font-semibold">(125)</span>
                  </div>
                  <p>256 GB</p>
                  <p>White Titanium</p>
                  <h1 className="font-bold "> Rs.1,70,000.00</h1>
                </div>
              </div>

              <div className="flex justify-center gap-x-10 font-semibold text-[16px] ">
                <button className="px-7 py-3 bg-gray-200 rounded-sm"> VIEW CART</button>
                <button className="px-7 py-3 bg-gray-200 rounded-sm"> CHECKOUT</button>
              </div>

              <div className="">
                <p className="text-[20px] font-bold"> Related Product</p>
                <div className="flex gap-x-5 py-2 border-b-2 border-gray-300">
                  <div>
                    <img src="/iphone.png" className="w-24" alt="" />
                  </div>
                  <div className="flex-1 space-y-2 mb-4">
                    <h1 className="font-poppins text-[18px]">
                      50W Super Fast Charger
                    </h1>
                    <div className="flex items-center gap-x-0.5 text-black ">
                      <FaStar className="text-orange-400" />
                      <FaStar className="text-orange-400" />
                      <FaStar className="text-orange-400" />
                      <FaStar className="text-orange-400" />
                      <FaRegStar className=" text-orange-400" />
                      <span className="font-semibold">(125)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <h1 className="font-bold text-[18px]"> Rs.600.00</h1>
                      <p className="text-gray-400 line-through"> Rs.800.00</p>
                      <span className="bg-orange-200 font-semibold py-1 px-2 mr-10 text-[13px]"> 30% OFF</span>
                    </div>
                    <button className="border-2 border-orange-400 px-2 py-1 rounded-sm">Add to Cart</button>
                  </div>

                </div>

              </div>

            </div>

            <div className="flex gap-x-5 py-2 border-b-2 border-gray-300  ">
              <div>
                <img src="/iphone.png" className="w-24" alt="" />
              </div>
              <div className="flex-1 space-y-2 mb-4">
                <h1 className="font-poppins text-[18px]">
                  50W Super Fast Charger
                </h1>
                <div className="flex items-center gap-x-0.5 text-black ">
                  <FaStar className="text-orange-400" />
                  <FaStar className="text-orange-400" />
                  <FaStar className="text-orange-400" />
                  <FaStar className="text-orange-400" />
                  <FaRegStar className=" text-orange-400" />
                  <span className="font-semibold">(125)</span>
                </div>
                <div className="flex justify-between items-center">
                  <h1 className="font-bold text-[18px]"> Rs.600.00</h1>
                  <p className="text-gray-400 line-through"> Rs.800.00</p>
                  <span className="bg-orange-200 font-semibold py-1 px-2 mr-10 text-[13px]"> 30% OFF</span>
                </div>
                <button className="border-2 border-orange-400 px-2 py-1 rounded-sm ">Add to Cart</button>
              </div>

            </div>
            <div className="py-7 px-3 space-y-5">




              <div className="">
                <div className="flex gap-x-5 py-2 border-b-2 border-gray-300">
                  <div>
                    <img src="/iphone.png" className="w-24" alt="" />
                  </div>
                  <div className="flex-1 space-y-2 mb-4">
                    <h1 className="font-poppins text-[18px]">
                      50W Super Fast Charger
                    </h1>
                    <div className="flex items-center gap-x-0.5 text-black ">
                      <FaStar className="text-orange-400" />
                      <FaStar className="text-orange-400" />
                      <FaStar className="text-orange-400" />
                      <FaStar className="text-orange-400" />
                      <FaRegStar className=" text-orange-400" />
                      <span className="font-semibold">(125)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <h1 className="font-bold text-[18px]"> Rs.600.00</h1>
                      <p className="text-gray-400 line-through"> Rs.800.00</p>
                      <span className="bg-orange-200 font-semibold py-1 px-2 mr-10 text-[13px]"> 30% OFF</span>
                    </div>
                    <button className="border-2 border-orange-400 px-2 py-1 rounded-sm">Add to Cart</button>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Product;
