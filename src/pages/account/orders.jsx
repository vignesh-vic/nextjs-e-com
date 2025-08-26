import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import Drawer from "@/layouts/Drawer";
import { getOrders, putOrderStatus } from "@/Api/OrderApi";
import { getPlaceOrderAdd } from "@/Api/AddressApi";
import { ImageUrl } from "@/utils/ImageUrl";
import Sidenavleft from "./Sidenavleft";
import { FiStar } from "react-icons/fi";
import InvoiceCreate from "@/utils/InvoiceCreate";
import { MdVerified } from "react-icons/md";
import { MdCancel } from "react-icons/md";
import Link from "next/link";
import PopUpModel from "@/layouts/PopUpModel ";
import RoundLoader from "@/components/ui/roundLoader";
import authRoute from "@/authentication/authRoute";
import CancelModel from "./ordersComponents/cancelModel";
import TrackYourOrder from "./ordersComponents/trackYourOrder";
import ViewOrderDetail from "./ordersComponents/viewOrderDetail";
import { toast } from "react-toastify";
let paramFilter = {};

const My_Order = () => {
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isTrackerOpen, setTrackerOpen] = useState(false);
  const [orderedData, setOrderedData] = useState([]);
  const [placeOrderAdd, setPlaceOrderAdd] = useState([]);
  const [viewOrder, setViewOrder] = useState(null);
  const [trackOrder, setTrackOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [orderId, setOrderId] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [cancelData, setCancelData] = useState(null);
  const [filters, setFilters] = useState({
    days: "",
    status: "",
  });

  const toggleDrawer = () => {
    setDrawerOpen(!isDrawerOpen);
  };

  const toggleTracker = () => {
    setTrackerOpen(!isTrackerOpen);
  };

  const getOrdersApi = async () => {
    setIsLoading(true);
    const storedData = localStorage.getItem("user");
    const localData = JSON.parse(storedData);

    try {
      const resData = await getOrders(localData.id);
      setOrderedData(resData?.data);
      setIsLoading(false);
    } catch (error) {
      console.log("error at getOrdersApi", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getplaceOrederAddress = async (id) => {
    setAddLoading(true);
    try {
      const res = await getPlaceOrderAdd(id);
      setPlaceOrderAdd(res?.data);
    } catch (error) {
      console.log("error at placeOrderAdd", error);
    } finally {
      setAddLoading(false);
    }
  };

  useEffect(() => {
    getOrdersApi();
  }, []);

  // cancel order function
  const handleCancelOrder = async (id) => {
    setOrderId(id);
    setIsOpen(true);
  };

  const handleOk = async (data) => {
    if (!data) {
        toast.warning('Reason cannot be empty!')
    } else {

      onClose();
      setIsLoading(true);
      try {
        const res = await putOrderStatus(orderId, "Cancelled,", data);
        setCancelData(res?.data);
        if (res) {
          getOrdersApi();
        }
      } catch (error) {
        console.log("error at cancelOrder", error);
      } finally {
        // setIsLoading(false);
      }
    }
  };

  const formatData = (data) => {
    const date = new Date(data);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  const orderFormatData = (data) => {
    const date = new Date(data);
    return (
      date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }) +
      " " +
      date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true, // Ensures AM/PM format
      })
    );
  };

  const onClose = () => {
    setIsOpen(!isOpen);
  };

  const handleTypeSelect = async (e) => {
    setIsLoading(true);
    try {
      setFilters((prevFilters) => ({ ...prevFilters, [name]: value })); // Update filter state
      let { name, value } = e.target;
      paramFilter = { ...paramFilter, [name]: value };
      const storedData = localStorage.getItem("user");
      const localData = JSON.parse(storedData);
      const res = await getOrders(localData.id, paramFilter);
      setOrderedData(res?.data);
    } catch (error) {
      console.log(error, "error at filter");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="flex gap-2  bg-gray-100 xl:p-5 ">
        <Sidenavleft />
        <div className="flex-1 xl:py-3">
          {isLoading ? (
            <RoundLoader />
          ) : (
            <div className=" flex-1 px-5 ">
              <div className="bg-gray-50 border border-slate-300 py-5   px-10  shadow-md ">
                {orderedData && orderedData != undefined && (
                  <div className="flex justify-end gap-x-16 ">
                    <div className="flex gap-x-4 items-center">
                      <p className="text-gray-700"> Order Timing</p>
                      <select
                        name="days"
                        className="border-2 p-1 text-xs border-orange-200 rounded-md"
                        onChange={handleTypeSelect}
                        value={filters.days} // Ensure selected value is displayed
                      >
                        <option value="">All </option>
                        <option value={7} className="">
                          Last 7 Days
                        </option>
                        <option value={15} className="">
                          Last 15 Days
                        </option>
                        <option value={30} className="">
                          Last 30 Days
                        </option>
                      </select>
                    </div>
                    <div className="flex  gap-x-5 items-center  ">
                      <p className="text-gray-700">Order Status</p>
                      <select
                        name="status"
                        className="border-2 text-xs px-3 py-1   border-orange-200 rounded-md"
                        onChange={handleTypeSelect}
                        value={filters.status} // Ensure selected value is displayed
                      >
                        <option value="">All </option>
                        <option value="Confirmed">Confirmed </option>
                        <option value="Packed">Packed </option>
                        <option value="Shipped">Shipped </option>
                        <option value="Out for Delivery">
                          Out for Delivery{" "}
                        </option>
                        <option value="Delivered">Delivered </option>
                        <option value="Cancelled">Cancelled </option>
                      </select>
                    </div>
                  </div>
                )}
                {orderedData &&
                  orderedData != undefined &&
                  orderedData?.length == 0 && (
                    <>
                      <div className="flex justify-center items-center">
                        <p className="text-gray-700 text-center p-3">
                          You haven’t placed any orders yet!
                          <img
                            src="/noOrders.svg"
                            alt="Logo"
                            className="h-60"
                          />
                        </p>
                      </div>
                    </>
                  )}

                <div className="mt-5">
                  {orderedData &&
                    orderedData != undefined &&
                    orderedData?.length > 0 &&
                    orderedData?.map((product, i) => (
                      <div key={product?.id}>
                        <div className=" border bg-white rounded-md shadow-lg  mb-4 ">
                          <div className="flex justify-between p-4">
                            <div>
                              {product?.items?.map((data, i) => {
                                return (
                                  <div className="py-2" key={i}>
                                    <div className="flex gap-4 text-[13px] ">
                                      <div>
                                        <img
                                          src={`${ImageUrl}${data?.image[0]}`}
                                          className=" h-[100px]  rounded-sm object-contain w-[120px] "
                                          alt="image"
                                        />
                                      </div>

                                      <div className=" ">
                                        <h1 className="font-bold capitalize max-w-[500px] ">
                                          {data?.productName?.slice(0, 69)}
                                        </h1>

                                        {/* Ratings */}
                                        <div className="flex items-center space-x-1  mt-1">
                                          {Array.from({
                                            length: data?.rating,
                                          })?.map((_, index) => (
                                            <FaStar
                                              key={index}
                                              color="orange"
                                              size={15}
                                            />
                                          ))}
                                          {Array.from({
                                            length: 5 - parseInt(data?.rating),
                                          })?.map((_, index) => (
                                            <FiStar
                                              color="orange"
                                              key={index}
                                              size={15}
                                            />
                                          ))}
                                          {data?.reviews?.length > 0 && (
                                            <span className="text-xs text-gray-500 ml-1">
                                              ({data?.reviews})
                                            </span>
                                          )}
                                        </div>
                                        <div>
                                          <h1 className="font-bold ">
                                            {" "}
                                            Rs.{data?.userPrice}
                                          </h1>
                                        </div>
                                        {data?.status == "Delivered" && (
                                          <p className="py-2">
                                            <Link
                                              href={
                                                `/account/Reviews?stockId=` +
                                                data.stockId
                                              }
                                              className="px-0 py-2 text-orange-600 text-[15px] hover:text-blue-600"
                                            >
                                              Write a Review
                                            </Link>
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                            <div className="flex  text-[13px]">
                              <div className="flex flex-col  space-y-5 font-semibold text-gray-700 ">
                                {product?.items?.some(
                                  (data) => data?.status !== "Delivered"
                                ) &&
                                  product?.status !== "Cancelled" && (
                                    <>
                                      <button
                                        className=" border-black font-bold"
                                        onClick={() => {
                                          setTrackOrder(product);
                                          toggleTracker();
                                        }}
                                      >
                                        <a className="relative inline-flex items-center justify-center  px-[16px] py-2 overflow-hidden font-medium text-indigo-600 transition duration-300 ease-out border border-orange-400 rounded-md shadow-md group">
                                          <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-orange-400 group-hover:translate-x-0 ease">
                                            <svg
                                              className="w-6 h-6"
                                              fill="none"
                                              stroke="currentColor"
                                              viewBox="0 0 24 24"
                                              xmlns="http://www.w3.org/2000/svg"
                                            >
                                              <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                stroke-width="2"
                                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                                              ></path>
                                            </svg>
                                          </span>
                                          <span className="absolute flex items-center justify-center w-full h-full text-black transition-all duration-300 transform group-hover:translate-x-full ease">
                                            Track Your Order
                                          </span>
                                          <span className="relative invisible">
                                            Track Your Order
                                          </span>
                                        </a>
                                      </button>
                                      {product?.status !=
                                        "Out For Delivery" && (
                                          <button
                                            onClick={() =>
                                              handleCancelOrder(product.id)
                                            }
                                            className="   border-black"
                                          >
                                            <a className="relative rounded-md px-[27px] py-[9px] overflow-hidden group bg-white  hover:bg-gradient-to-r hover:from-red-500 hover:to-red-400  hover:text-white  border-red-400 border hover:ring-2 hover:ring-offset-2 shadow-md hover:ring-red-400 transition-all ease-out duration-300">
                                              <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
                                              <span className="relative font-medium text-black">
                                                Cancel Order
                                              </span>
                                            </a>{" "}
                                          </button>
                                        )}
                                    </>
                                  )}
                              </div>
                              {product?.order_track?.map((data) => (
                                <div>
                                  {data.status == "Cancelled" && (
                                    <>
                                      <p className="flex items-center text-red-600">
                                        <MdCancel
                                          size={25}
                                          className="text-red-600"
                                        />
                                        <span className="pl-1 text-[15px]">
                                          Cancelled
                                        </span>
                                      </p>
                                      <p className="pl-1 text-[12px] text-gray-500">
                                        {orderFormatData(data.createdOn)}
                                      </p>
                                    </>
                                  )}

                                  {data.status == "Delivered" && (
                                    <>
                                      <p className="flex items-center justify-center py-3 text-green-600">
                                        <MdVerified
                                          size={25}
                                          className="text-green-600"
                                        />
                                        <span className="pl-1  text-[15px]">
                                          Delivered
                                        </span>
                                      </p>
                                      <p className="pl-1 text-[12px]  text-gray-500">
                                        {orderFormatData(data.createdOn)}
                                      </p>

                                      <p className="my-3">
                                        <InvoiceCreate receiptData={product} />
                                      </p>
                                    </>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="flex justify-between p-3 bg-orange-200 rounded-b-md items-center text-[14px]">
                            <p className="text-blue-900">
                              <span className="font-bold">Order Placed:</span>
                              {formatData(product?.createdOn)}
                            </p>
                            <p className="text-blue-900">
                              <span className="font-bold">Order Total: </span>
                              Rs. {product?.total}
                            </p>
                            <p className="text-blue-900">
                              <span className="font-bold">Order ID:</span>
                              123-125468-265433
                            </p>
                            <button
                              className=" p-2 rounded-md  "
                              onClick={() => {
                                setViewOrder(product);
                                getplaceOrederAddress(product?.addressId);
                                toggleDrawer();
                              }}
                            >
                              <a className="relative bg-white inline-flex items-center px-12 py-2 overflow-hidden text-md font-medium text-indigo-950 border border-indigo-950 rounded-md hover:text-white group hover:bg-gray-50">
                                <span className="absolute left-0 block w-full h-0 transition-all bg-indigo-950 opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
                                <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
                                  <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      stroke-linecap=""
                                      stroke-linejoin="round"
                                      stroke-width="2"
                                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                                    ></path>
                                  </svg>
                                </span>
                                <span className="relative font-semibold ">
                                  View Order Details
                                </span>
                              </a>{" "}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>

                {/* Drawer Component  for view Order*/}
                <Drawer isOpen={isDrawerOpen} onClose={toggleDrawer}>
                  <ViewOrderDetail
                    viewOrder={viewOrder}
                    placeOrderAdd={placeOrderAdd}
                    toggleDrawer={toggleDrawer}
                    addLoading={addLoading}
                  />
                </Drawer>

                {/* track your order */}
                <Drawer isOpen={isTrackerOpen} onClose={toggleTracker}>
                  <TrackYourOrder
                    toggleTracker={toggleTracker}
                    trackOrder={trackOrder}
                  />
                </Drawer>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* cancel order popup model */}
      <PopUpModel isOpen={isOpen} onClose={onClose}>
        <CancelModel
          isLoading={isLoading}
          handleOk={handleOk}
          onClose={onClose}
        />
      </PopUpModel>
    </>
  );
};

export default authRoute(My_Order);
