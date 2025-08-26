import { ImageUrl } from '@/utils/ImageUrl';
import React, { memo } from 'react'
import { FaStar } from 'react-icons/fa';
import { FiStar } from 'react-icons/fi';
import { IoArrowBack } from 'react-icons/io5';

const ViewOrderDetail = memo(({ viewOrder, toggleDrawer, addLoading, placeOrderAdd }) => {


  return (
      <div className="overflow-y-scroll scrollbar-none scrollbar-thin py-2 max-h-[600px]">
          <p onClick={toggleDrawer} className="cursor-pointer">
              <IoArrowBack size={25} />
          </p>
          <div className="p-3   border-b border-black">
              <div className=" ">
                  <h1 className="text-center font-bold pb-2">
                      Order Details
                  </h1>
                  <h1 className="text-center  pb-2 text-green-500">
                      <span className="text-gray-800 font-bold">
                          Status :
                      </span>
                      {viewOrder && viewOrder.status && viewOrder.status}
                  </h1>
              </div>
              <div className="  mt-1 ">
                  {viewOrder &&
                      viewOrder != undefined &&
                      viewOrder?.items.length > 0 && (
                          <div>
                              {viewOrder?.items?.map((data, i) => {
                                  return (
                                      <div className="py-2" key={i}>
                                          <div className="flex gap-2 text-[13px] ">
                                              <div>
                                                  <img
                                                      src={`${ImageUrl}${data?.image[0]}`}
                                                      className=" h-[100px] object-contain w-[100px] "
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
                                                          Rs.{data?.userPrice}
                                                      </h1>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  );
                              })}
                          </div>
                      )}
              </div>
          </div>

          <div className="ml-10 py-2 space-y-5 ">
              <div className="">
                  <h1 className="font-bold ">Delivery Address</h1>
                  {addLoading ? (
                      <div className="flex animate-pulse space-x-4">
                          <div className="flex-1 space-y-6 py-1">
                              <div className="h-2 rounded bg-gray-200"></div>
                              <div className="space-y-3">
                                  <div className="grid grid-cols-3 gap-4">
                                      <div className="col-span-2 h-2 rounded bg-gray-200"></div>
                                      <div className="col-span-1 h-2 rounded bg-gray-200"></div>
                                      <div className="col-span-1 h-2 rounded bg-gray-200"></div>
                                      <div className="col-span-1 h-2 rounded bg-gray-200"></div>
                                  </div>
                              </div>
                              <div className="h-2 rounded bg-gray-200"></div>
                          </div>
                      </div>
                  ) : (
                      placeOrderAdd &&
                      placeOrderAdd != undefined &&
                      placeOrderAdd?.length > 0 &&
                      placeOrderAdd?.map((add, i) => (
                          <div className="w-[250px] text-gray-400 text-sm space-y-2 mt-2">
                              <p> {add?.name}</p>
                              <p> {add?.mobile}</p>
                              <p className="">{add?.line1}</p>
                              <p>
                                  {add?.city} - {add?.pincode}
                              </p>
                          </div>
                      ))
                  )}
              </div>
              <div className="space-y-2">
                  <h1 className="font-semibold "> Payment Method</h1>
                  <p className="text-gray-400 text-sm">
                      Cash on Delivery
                  </p>
              </div>
              <div className="space-y-2">
                  <h1 className="font-semibold "> Order Summery</h1>
                  <div className="flex justify-between text-gray-400 ">
                      <ul className="flex flex-col space-y-2 text-sm">
                          <li> Subtotal ({viewOrder?.items?.length})</li>
                          <li> Promo Code:</li>
                          <li> Shipping Charges</li>
                          <li>Wallet Amount</li>
                          <li className="font-semibold"> Order Total</li>
                      </ul>
                      <ul className="flex flex-col mr-10 text-right space-y-2 text-sm">
                          <li>
                              {viewOrder?.items &&
                                  viewOrder?.items
                                      ?.reduce(
                                          (acc, item) =>
                                              acc +
                                              parseInt(item.userPrice) *
                                              parseInt(item.qty),
                                          0
                                      )
                                      .toLocaleString("en-IN")}
                          </li>
                          <li> Rs.00</li>
                          <li>Free</li>
                          <li>Rs.00</li>
                          <li className="font-semibold">
                              {" "}
                              Rs. {viewOrder?.total.toLocaleString("en-IN")}
                          </li>
                      </ul>
                  </div>
              </div>
          </div>
      </div>
  )
})

export default ViewOrderDetail
