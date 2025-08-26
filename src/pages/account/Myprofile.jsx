import React, { useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import Sidenavleft from "./Sidenavleft";
import authRoute from "@/authentication/authRoute";

const Myprofile = () => {
  const [data, setData] = useState(null);

  async function FetchFun() {
    let data = await fetch("http://zcom-node-server.onrender.com/zcom/user?id=1");
    let productData = await data.json();
    setData(productData);
  }

  useEffect(() => {
    FetchFun();
  }, []);

  return (
    <div>
      <>
        <div className="flex bg-gray-200">
          <Sidenavleft />
          <div className="flex-1 container mx-auto gap-x-10 p-5">
            <div className="flex-1">
              <div className=" space-y-5">
                <div className=" bg-white text-black px-20 py-7">
                  <div className="flex justify-between border-2 border-gray-400 p-5 rounded-md">
                    <div className="space-y-3">
                      <h1 className="font-bold text-lg">User Name</h1>
                      <p className="text-sm">Male</p>
                      <p className="text-sm">+91 987543210 </p>
                      <p className="text-sm">Sample123@gmail.com</p>
                    </div>
                    <div className="   font-bold text-blue-950 text-[15px]">
                      <div className="flex gap-x-1 items-center">
                        <FaEdit />
                        <p>Edit</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white px-20 py-3  text-black font-bold text-[15px]">
                  <form action="">
                    <div className="p-3 w-[45%]">
                      <div className="flex-1 space-y-5 ">
                        <div className="space-y-2">
                          <label className="block">First Name</label>
                          <input
                            type="text"
                            placeholder="Enter your Name"
                            className="border-[2px]  border-gray-300 font-normal rounded-md py-1 px-3 w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block">Profile Picture</label>
                          <div>
                            <div className="w-[70px] h-[60px] border border-gray-400 rounded-md mb-2">
                              <img src="/img.png" className="p-5" alt="" />
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="block"> Gender</label>
                          <div className="flex gap-5 text-sm">
                            <input type="radio" className="" />
                            Male
                            <input type="radio" />
                            Female
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="block"> Phone Number</label>
                          <div className="flex gap-3">
                            <span className="border-2 text-gray-400 p-1 border-gray-400 rounded-md font-normal">
                              +91
                            </span>
                            <input
                              type="text"
                              placeholder="Enter a Number"
                              className="border-[2px] font-normal border-gray-400 rounded-md py-1 px-2 w-full"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="block">Email Address</label>
                          <input
                            type="text"
                            placeholder="Enter a Email"
                            className="border-[2px] font-normal px-2  border-gray-400 rounded-md py-1 w-full"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="px-24">
                        <button className="bg-orange-400 px-8 py-2 text-white text-[16px] rounded-sm">
                          Submit
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    </div>
  );
};

export default authRoute(Myprofile);
