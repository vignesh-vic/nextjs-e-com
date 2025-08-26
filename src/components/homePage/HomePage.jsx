import React from "react";
import React_Banner from "./React_Banner";
import { ImageUrl } from "@/utils/ImageUrl";
import Link from "next/link";




const HomePage = ({ categories, banners }) => {
  return (
    <div className="">
      <div className="w-[95%] mx-auto text-black p-5 flex ">
        <div className="space-y-3 hidden md:block w-[27%] lg:w-[21%] h-[70vh]">
          <div className="flex text-1xl gap-x-3 font-bold mx-4 ">
            <img src="/all_category.png" height={20} width={25} alt="icon" />
            <h6 className=""> All Categories</h6>
          </div>
          <div
            className="border  p-3  bg-white rounded-lg border-gray-300 font-semibold  max-h-[490px]  space-y-8 overflow-y-auto 
          [&::-webkit-scrollbar]:w-2
  [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full
  dark:[&::-webkit-scrollbar-track]:bg-neutral-300
  dark:[&::-webkit-scrollbar-thumb]:bg-neutral-300 "
          >
            <div className=" space-y-5 ">
              <ul className="space-y-4 ">
                {
                  categories?.map((item, index) => {
                    return (
                      <li key={index} className={`flex flex-col `}>
                        <span className="flex justify-between items-center">
                          <Link
                            className="flex justify-between items-center gap-x-3 text-sm font-normal"
                            href={"/category/" + item?.id}
                          >
                            <img
                              src={ImageUrl + item.image}
                              className="w-6 h-6"
                            />
                            <span style={{ fontWeight: 500 }}>
                              {item?.category}
                            </span>
                          </Link>
                        </span>
                      </li>
                    );
                  })}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex-1 md:pl-10 space-y-5 rounded-md ">
          <div>
            <React_Banner banners={banners}/>
          </div>
          <div className="md:flex">
            <div className="text-black flex flex-col md:flex-row  gap-5  bg-white justify-between rounded-md ">
              <div className="flex bg-green-50 p-5 flex-1 rounded-md">
                <div className="space-y-1 ">
                  <p className="text-lg font-bold text-[#88b343]">
                    {" "}
                    Best Selling Products
                  </p>
                  <p className="text-[14px] flex-wrap">
                    Discover our most popular picks! From cutting-edge gadgets
                    to everyday essentials these top-rated products are customer
                    favorites. Find out why everyone loves them!
                  </p>
                </div>
                <div className="flex items-center">
                </div>
              </div>

              <div className=" md:flex flex-1 bg-[#fcf3f0] p-5 rounded-md">
                <div className="space-y-1 ">
                  <p className="text-lg font-bold text-[#af2c53]">
                    Block Buster Sale
                  </p>
                  <p className="text-[14px] flex-wrap">
                    Don't miss out on our biggest discounts of the season! Shop
                    now and enjoy unbeatable prices on a wide range of products.
                    Hurry, while supplies last!
                  </p>
                  {/* <div className="  flex  flex-wrap gap-3   bg-[#FCF0EB] text-red-900 font-bold ">
                  <p className="bg-red-200 p-2 rounded-md">{timeLeft.days} d</p>
                  <p className="bg-red-200 p-2 rounded-md">{timeLeft.hours} h</p>
                  <p className="bg-red-200 p-2 rounded-md">{timeLeft.minutes} m</p>
                  <p className="bg-red-200 p-2 rounded-md">{timeLeft.seconds} s</p>
                </div> */}
                </div>
                <div className="flex items-center">
                  {/* <button className="bg-red-600 rounded-md px-6 py-2  text-white font-bold">Explore</button> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};




export default HomePage;


