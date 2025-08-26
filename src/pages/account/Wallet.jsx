import React, { useState, useEffect } from "react";
import Sidenavleft from "./Sidenavleft";
import { useSelector } from "react-redux";
import axiosHandler from "@/utils/axiosHandler";
import RoundLoader from "@/components/ui/roundLoader";
import authRoute from "@/authentication/authRoute";

const Wallet = () => {
  const { user, userAmount } = useSelector((state) => state?.userState);
  const [walletHistory, setWalletHistory] = useState();
  const [loading, setLoading] = useState(false);

  const getUserWallet = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const res = await axiosHandler.get("/user_wallet?userId=" + user?.id);
      setWalletHistory(res?.data?.data);
    } catch (error) {
      console.log("error at getUserWallet", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      getUserWallet();
    }
  }, []);

  const formatData = (data) => {
    const date = new Date(data);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  return (
    <>
      <div className="flex gap-2  bg-gray-100 xl:p-5 ">
        <Sidenavleft />
        <div className="flex-1 ">
          <div className="">
            <div className=" ">
              <div className="flex py-5 xl:py-3 gap-x-10 ">
                <div className="space-y-3 flex-1 px-5">
                  <div className="bg-white py-2 px-10 flex justify-between">
                    <div>
                      <h1 className="font-bold">Available Wallet Amount</h1>
                      <p className="text-gray-400 text-[15px]">
                        of {user?.userName}
                      </p>
                    </div>
                    <div className="bg-orange-100 flex items-center px-5 rounded-full border-2 border-orange-400 font-bold">
                      <h1>Rs. {userAmount}</h1>
                    </div>
                  </div>
                  {
                    loading && <RoundLoader />

                  }
                  <div className="bg-white p-3">
                    {walletHistory?.length > 0 && (
                      <>
                        <div className="flex justify-end gap-x-5">
                          <div className="flex gap-x-2 items-center">
                            <h1 className="">Wallet History</h1>
                            <select className="border-2 p-2 text-sm border-orange-300 rounded-md outline-none">
                              <option value="">Last 30 Days</option>
                            </select>
                          </div>
                          <div className="flex gap-x-2 items-center">
                            <h1 className="">Wallet Status</h1>
                            <select className="border-2 text-sm px-8 py-2 border-orange-300 rounded-md outline-none">
                              <option value="">All</option>
                            </select>
                          </div>
                        </div>
                        <section className="container mx-auto py-16  ">
                          <div className="w-full mb-8 overflow-hidden rounded-lg shadow-lg">
                            <div className="w-full overflow-x-auto">
                              <table className="w-full">
                                <thead>
                                  <tr className="text-md font-semibold tracking-wide text-left  text-gray-900 bg-gray-100 capitalize border-b border-gray-600">
                                    <th className="px-4 py-3">Description</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Date</th>
                                    <th className="px-4 py-3">Amount</th>
                                  </tr>
                                </thead>
                                <tbody className="bg-white">
                                  {loading ?
                                    (
                                      <tr>
                                        <td
                                          colSpan="3"
                                          className="text-center py-4"
                                        >
                                          <RoundLoader />
                                        </td>
                                      </tr>
                                    )
                                    : (
                                      walletHistory &&
                                      walletHistory.map((data, i) => (
                                        <tr
                                          key={i}
                                          className="text-gray-700 border-b border-black"
                                        >
                                          <td className="px-4 py-3 text-ms  ">
                                            <p>{data?.reason}</p>
                                          </td>
                                          <td className="px-4 py-3 text-xs">
                                            <span className="px-2 py-1  leading-tight text-green-700 bg-green-100 rounded-sm">
                                              {data?.status}
                                            </span>
                                          </td>
                                          <td className="px-4 py-3 text-ms  ">
                                            <p>{formatData(data?.createdOn)}</p>
                                          </td>

                                          <td className="px-4 py-3 text-ms font-semibold flex gap-3 items-center ">
                                            <p className="">Rs. {data?.amount}</p>
                                            <span
                                              className={`text-[10px] bg-red-100 rounded-sm p-1 ${data?.operation === "minus"
                                                  ? "text-red-500"
                                                  : "text-green-500"
                                                }`}
                                            >
                                              {data?.operation === "minus"
                                                ? "Debited"
                                                : "Credited"}
                                            </span>
                                          </td>
                                        </tr>
                                      ))
                                    )}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </section>
                      </>
                    )}
                    {
                      !loading && walletHistory?.length == (
                        <>
                          <p className="text-center p-1">No History To show!</p>
                          <div className="flex justify-center items-center">
                            <img
                              src="/walletNO.png"
                              alt="no wallet"
                              className="h-64"
                            />
                          </div>
                        </>
                      )
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default authRoute(Wallet);
