import Timeline from '@/pages/Timeline'
import { ImageUrl } from '@/utils/ImageUrl'
import React, { memo } from 'react'
import { FaStar } from 'react-icons/fa'
import { FiStar } from 'react-icons/fi'
import { IoArrowBack } from 'react-icons/io5'

const TrackYourOrder = memo(({ toggleTracker, trackOrder }) => {
    return (
        <div className="overflow-y-scroll scrollbar-thin  max-h-[700px]">
            <p onClick={toggleTracker} className="cursor-pointer">
                <IoArrowBack size={25} />
            </p>

            <div className="px-5 space-y-2  ">
                <div className="space-y-2 ">
                    <h1 className="text-center font-bold">
                        Track Your Order
                    </h1>
                </div>
                <div className="  mt-1  ">
                    {trackOrder &&
                        trackOrder != undefined &&
                        trackOrder?.items?.length > 0 &&
                        trackOrder?.items?.map((product, i) => (
                            <div key={i}>
                                <div
                                    className={`py-3 flex justify-between ${trackOrder?.items?.length - 1 == i
                                        ? "border-b border-black  "
                                        : ""
                                        }   `}
                                >
                                    <div>
                                        <div className="flex text-[13px] ">
                                            <div>
                                                <img
                                                    src={`${ImageUrl}${product?.image[0]}`}
                                                    className="w-[70px]"
                                                    alt=""
                                                />
                                            </div>

                                            <div className="px-3 ">
                                                <h1 className="capitalize ">
                                                    {product?.productName}
                                                </h1>
                                                {/* Ratings */}
                                                <div className="flex items-center space-x-1  mt-1">
                                                    {Array.from({
                                                        length: product?.rating,
                                                    })?.map((_, index) => (
                                                        <FaStar
                                                            key={index}
                                                            color="orange"
                                                            size={15}
                                                        />
                                                    ))}
                                                    {Array.from({
                                                        length: 5 - parseInt(product?.rating),
                                                    })?.map((_, index) => (
                                                        <FiStar
                                                            color="orange"
                                                            key={index}
                                                            size={15}
                                                        />
                                                    ))}
                                                    {product?.reviews?.length > 0 && (
                                                        <span className="text-xs text-gray-500 ml-1">
                                                            ({product?.reviews})
                                                        </span>
                                                    )}
                                                </div>
                                                <div>
                                                    <h1 className="font-bold ">
                                                        Rs.{product?.userPrice}
                                                    </h1>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            </div>
            <div className="px-5 py-5  ">
                <Timeline trackOrder={trackOrder} />
            </div>
            <div className="p-10"></div>
        </div>
    )
})

export default TrackYourOrder
