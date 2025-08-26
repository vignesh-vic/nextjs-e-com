import Link from "next/link";
import React from "react";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { user } = useSelector((state) => state?.userState);

  return (
    <div className="hidden sm:block">
      <div className="w-[97%] mx-auto border-b border-[#c4c2c2]">
        <div className="flex justify-between px-4 py-2">
          <ul className="flex  flex-col text-md  p-4 sm:p-0 sm:flex-row text-[#ffbd43] gap-5  flex-wrap font-semibold  ">
            <Link className="group" href={"/AboutUs"}>
              About US
              <div className="shadow-lg bg-gray-500 h-[2px] w-0 group-hover:w-full transition-all rounded-md duration-500"></div>
            </Link>
            <Link href={"/ContactUs"} className="group">
              Contact
              <div className="shadow-lg bg-gray-500 h-[2px] w-0 group-hover:w-full transition-all rounded-md duration-500"></div>
            </Link>
            <Link href={"/Faq"} className="group">
              FAQ{" "}
              <div className="shadow-lg bg-gray-500 h-[2px] w-0 group-hover:w-full transition-all rounded-md duration-500"></div>
            </Link>
          </ul>
          <div className="text-md">
            <ul className="flex flex-col  pl-4 pt-2 sm:p-0 sm:flex-row gap-5 text-orange-300  font-semibold ">
              {user && (
                <Link href={"/account/orders"} className="group">
                  MyOrder{" "}
                  <div className="shadow-lg bg-gray-500 h-[2px] w-0 group-hover:w-full transition-all rounded-md duration-500"></div>
                </Link>
              )}
              <li className="flex items-center ">EN</li>
              <li className="flex items-center">INR</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
