"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

const FeatureHighlights = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { triggerOnce: true, threshold: 0.2 });

  const FeatureHighlighData = [
    {
      icon: "homePageImages/easy_replacement.png",
      title: "Easy Replacement",
      description: "",
    },
    {
      icon: "homePageImages/shipping.png",
      title: "Quick Shipping",
      description: "",
    },
    {
      icon: "homePageImages/secure-shopping.png",
      title: "Safe Shopping",
      description: "",
    },
    {
      icon: "homePageImages/secure-payment.png",
      title: "Safe Payments",
      description: "",
    },
  ];

  return (
    <div className="border-y border-gray-300 my-4">
      <div className=" w-[95%] mx-auto">
        <div
          ref={ref}
          className="flex  justify-between items-center md:mx-5 flex-wrap py-2"
        >
          {FeatureHighlighData &&
            FeatureHighlighData != undefined &&
            FeatureHighlighData?.length > 0 &&
            FeatureHighlighData?.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: index * 0.2,
                  ease: "easeOut",
                  type: "spring",
                  stiffness: 100,
                }}
                className=""
              >
                <div key={index} className="flex">
                  <div className="">
                    <img
                      src={feature?.icon}
                      alt={feature?.title}
                      height={50}
                      width={70}
                    />
                  </div>
                  <div className="flex flex-col justify-center pl-2">
                    <h3 className="font-bold text-sm ">{feature?.title}</h3>
                    <p className="text-sm text-gray-600 flex-wrap flex max-w-[200px] ">
                      {feature?.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureHighlights;
