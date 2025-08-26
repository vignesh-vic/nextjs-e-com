import React from "react";
import Sidenavleft from "./Sidenavleft";
import authRoute from "@/authentication/authRoute";

const Seller = () => {
  return (
    <>
      <div className="flex gap-2  bg-gray-100 xl:p-5 ">
        <Sidenavleft />
        <div className="flex-1 px-0 py-0">
          <div className="  flex ">
            <div className="container mx-auto flex py-5 md:py-3">
              <div className="space-y-3 flex-1 px-5">
                <div className="bg-white py-2 px-10">
                  <h1 className="font-bold ">Welcome !</h1>
                  <p className="text-gray-400 ">
                    {" "}
                    Your Request Has Been Sent to the Aqpe Ecommerce Team.
                  </p>
                </div>
                <div className="bg-white p-10 min-h-[50vh]">
                  <form action="">
                    <div className="flex justify-around gap-[100px]">
                      <div className="flex-1 space-y-10 ">
                        <div className="space-y-2">
                          <label className="block">Full Name</label>
                          <input
                            type="text"
                            className="border-[2px]  border-gray-400 rounded-md py-2 w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block"> Phone Number</label>
                          <div className="flex gap-3">
                            <span className="border-2 text-gray-400 p-3 border-gray-400 rounded-md">
                              +91
                            </span>
                            <input
                              type="text"
                              className="border-[2px]  border-gray-400 rounded-md py-2 w-full"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="block">Email ID</label>
                          <input
                            type="text"
                            className="border-[2px]  border-gray-400 rounded-md py-2 w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block">Shop Name</label>
                          <input
                            type="text"
                            className="border-[2px]  border-gray-400 rounded-md py-2 w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block"> City</label>
                          <input
                            type="text"
                            className="border-[2px]  border-gray-400 rounded-md py-2 w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block">State</label>
                          <input
                            type="text"
                            className="border-[2px]  border-gray-400 rounded-md py-2 w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block"> Pin Code</label>
                          <input
                            type="text"
                            className="border-[2px]  border-gray-400 rounded-md py-2 w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block"> LatLong</label>
                          <input
                            type="text"
                            className="border-[2px]  border-gray-400 rounded-md py-2 w-full"
                          />
                        </div>
                      </div>

                      <div className="flex-1 space-y-10">
                        <div className="space-y-2">
                          <label className="block"> Shop Image</label>

                          <div>
                            <div className="w-[100px] h-[90px] border-2 border-gray-400 rounded-md mb-3">
                              <img src="/img.png" className="p-7" alt="" />
                            </div>
                            <span className="text-gray-300 ">
                              Click to Add Image
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="block"> Aadhar Number</label>
                          <input
                            type="text"
                            className="border-[2px]  border-gray-400 rounded-md py-2 w-full "
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block"> Aadhar Image</label>
                          <div className="flex gap-x-10 ">
                            <div className="w-[100px] h-[90px] border-2 border-gray-400 rounded-md mb-2">
                              <img src="/img.png" className="p-7" alt="" />
                            </div>
                            <div className="w-[100px] h-[90px] border-2 border-gray-400 rounded-md">
                              <img src="/img.png" className="p-7" alt="" />
                            </div>
                          </div>
                          <span className="text-gray-300">
                            Click to Add Image
                          </span>
                        </div>
                        <div className="space-y-2">
                          <label className="block"> PAN Number</label>
                          <input
                            type="text"
                            className="border-[2px]  border-gray-400 rounded-md py-2 w-full "
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block"> PAN Image</label>
                          <div>
                            <div className="w-[100px] h-[90px] border-2 border-gray-400 rounded-md mb-2">
                              <img src="/img.png" className="p-7" alt="" />
                            </div>
                            <span className="text-gray-300">
                              Click to Add Image
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="block"> GST Number</label>
                          <input
                            type="text"
                            className="border-[2px]  border-gray-400 rounded-md py-2 w-full"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex gap-x-3 mt-5">
                        <input type="checkbox" />
                        <p>
                          I agree to the terms and conditions as set out by the
                          user agreement
                        </p>
                      </div>

                      <div className="flex justify-center gap-x-10">
                        <button className="bg-orange-400 px-10 py-3 text-white rounded-sm">
                          Submit
                        </button>
                        <button className="bg-gray-300 px-10 py-3 text-black rounded-sm">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default authRoute(Seller);
