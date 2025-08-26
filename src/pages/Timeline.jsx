import React, { useState, useEffect } from 'react';
import { FaBox, FaShippingFast, FaTruck, FaCheckCircle, FaClipboardCheck, } from "react-icons/fa";

const Timeline = ({ trackOrder }) => {

  const steps = [
    { title: "Confirmed", description: "We have received your order.", icon: <FaClipboardCheck /> },
    { title: "Packed", description: "Your order is being prepared.", icon: <FaBox /> },
    { title: "Shipped", description: "Your order is on the way!", icon: <FaShippingFast /> },
    { title: "Out for Delivery", description: "Order is out for delivery.", icon: <FaTruck /> },
    { title: "Delivered", description: "Order delivered to your address.", icon: <FaCheckCircle /> },
  ];


  const [animatedStep, setAnimatedStep] = useState(0);

  useEffect(() => {
    if (trackOrder && trackOrder.order_track) {
      setAnimatedStep(0); // Reset animation
      const stepsToAnimate = trackOrder.order_track.length - 1;
      const interval = setInterval(() => {
        setAnimatedStep((prevStep) => {
          if (prevStep < stepsToAnimate) {
            return prevStep + 1;
          } else {
            clearInterval(interval);
            return prevStep;
          }
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [trackOrder]);

  let items;
  let filteredOrderStatus;

  // Remove items from tempOrderStatus that have matching statuses in trackOrder.order_track
  if (trackOrder?.order_track[trackOrder?.order_track.length - 1]?.status === "Cancelled") {
    items = trackOrder?.order_track
  }
  else {
    filteredOrderStatus = steps.filter(
      (item) => !trackOrder?.order_track.some((trackItem) => trackItem.status === item.status)
    );
    items = [
      // ...trackOrder.order_track,
      ...filteredOrderStatus,
    ]
  }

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

  return (
    <div className='flex flex-col gap-y-4'>
      <h2 className=" font-semibold ">Order Tracking</h2>

      <div className="max-w-4xl  ">
        <div className="relative">
          {/* Background line */}
          <div className="absolute left-3.5 top-0 w-0.5 h-full bg-gray-300"></div>

          {/* orange progress line with animation */}
          <div
            className="absolute left-3.5 top-0 w-0.5 bg-orange-400 transition-all duration-700 ease-in-out"
            style={{ height: `${(animatedStep / (steps.length - 1)) * 100}%` }}
          ></div>

          <ul className="space-y-6">
            {steps.map((step, index) =>{
              const matchedStatus = trackOrder?.order_track.find(
                (order) => order.status === step.title
              );


              return (

                <li key={index} className="relative flex items-start group">
                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded-full border transition-all duration-700 ease-in-out ${index <= animatedStep ? "bg-orange-400 border-orange-400 text-white" : "bg-white border-gray-300 text-gray-400"
                      }`}
                  >
                    {step.icon}
                  </div>

                  <div
                    className={`ml-3 transition-all duration-500 ease-in-out transform ${index <= animatedStep ? "opacity-100 translate-x-0" : "opacity-50 translate-x-4"
                      }`}
                  >
                    <h3
                      className={` font-semibold transition-colors duration-500 ${index <= animatedStep ? "text-orange-400" : "text-gray-400"
                        }`}
                    >
                      {step.title}
                    </h3>
                    {matchedStatus?.createdOn && (
                      <p className="text-xs text-gray-900">
                        {orderFormatData(matchedStatus.createdOn)}
                      </p>
                    )}
                    <p className="text-gray-400 text-sm">{step.description}</p>
                  </div>
                </li>
              )
            } )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
