import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { Ri24HoursLine } from "react-icons/ri";
import { VscFeedback } from "react-icons/vsc";
import { FaUsersBetweenLines } from "react-icons/fa6";
import { MdOutlineSupportAgent } from "react-icons/md";
import { FaHandsHelping } from "react-icons/fa";
import authRoute from "@/authentication/authRoute";


const texts = ["ELITE", "POINT", "ZONE"];
const text = "Nearby PREMIUM ELITE – Exclusive Support, Effortless Experience";

const Elite = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    // Rotating text effect
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % texts.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[index]);
        setIndex(index + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <>
      <div className="bg-white ">
        <div>
          <div className="flex font-serif  justify-center  text-blue-950 bg-gray-100 shadow-md text-5xl font-semibold overflow-hidden p-5">
            PREMIUM
            <div className="relative h-10 w-44">
              {texts.map((text, index) => (
                <div
                  key={index}
                  className={`absolute w-full text-center font-semibold transition-all duration-700 ease-in-out text-orange-400 ${index === activeIndex
                    ? "opacity-100 -translate-y-0"
                    : "opacity-0 -translate-y-10"
                    }`}
                >
                  {text}
                </div>
              ))}
            </div>
          </div>
          <div className="w-[90%] mx-auto">
            <div className="grid grid-cols-2 justify-center items-center ">
              <img src="/Elite1.png" className="w-[700px]" alt="" />
              <div className="space-y-3">
                <p
                  className="text-[22px]  border-r-2 pr-1 font-bold"
                  style={{ borderColor: showCursor ? "white" : "transparent" }}
                >
                  {displayedText}
                </p>
                <p>
                  With Nearby PREMIUM ELITE, we bring exclusive, high-priority
                  assistance right to your doorstep, ensuring that every
                  interaction with  is effortless and efficient. Whether
                  you’re facing an issue with your order, need instant support,
                  or require expert guidance, our elite service is tailored to
                  meet your needs with speed, precision, and professionalism.
                  Enjoy personalized shopping recommendations, faster delivery
                  options, and priority customer care—because your time and
                  satisfaction matter to us. We go beyond standard support by
                  offering VIP perks, early access to deals, and expert
                  consultations, making every purchase a premium experience. No
                  more waiting in queues or struggling with delayed
                  responses—Nearby PREMIUM ELITE ensures that help is always
                  just a step away. Elevate your shopping journey with the
                  best-in-class service, designed exclusively for our valued
                  customers.
                </p>
              </div>
            </div>

            <div className="">
              <Marquee
                speed={60}
                gradient={false}
                direction="left"
                className="py-2 rounded-lg "
              >
                <div className="grid grid-cols-5 gap-8  p-10 w-[1700px] ">
                  <div className="bg-green-100 shadow-md p-3 rounded-md text-center hover:bg-blue-500 hover:bg-opacity-50 transition duration-500 hover:scale-110 space-y-2">
                    <div className="flex items-center justify-evenly">
                      <MdOutlineSupportAgent className="text-[25px] text-orange-500" />
                      <h1 className="text-xl font-semibold">
                        Personalized Assistance
                      </h1>
                    </div>
                    <p>
                      Get dedicated support from our expert representatives who
                      understand your preferences and needs.
                    </p>
                  </div>
                  <div className="bg-blue-100 shadow-md p-3 rounded-md text-center hover:bg-red-500 hover:bg-opacity-50 transition duration-500 hover:scale-110 space-y-2">
                    <div className="flex items-center justify-evenly">
                      <FaHandsHelping className="text-[25px] text-orange-500" />
                      <h1 className="text-xl font-semibold">
                        Exclusive Benefits
                      </h1>
                    </div>
                    <p>
                      Get early access to new products, VIP deals, and premium
                      customer service, making your experience truly special.
                    </p>
                  </div>
                  <div className="bg-red-100 shadow-md p-3 rounded-md text-center hover:bg-blue-500 hover:bg-opacity-50 transition duration-500 hover:scale-110 space-y-2">
                    <div className="flex items-center justify-evenly">
                      <Ri24HoursLine className="text-[25px] text-orange-500" />
                      <h1 className="text-xl font-semibold">
                        24/7 Availability{" "}
                      </h1>
                    </div>
                    <p>
                      Whether it's a product inquiry, a technical issue, or a
                      return request, our Premium Elite team is always ready to
                      assist you
                    </p>
                  </div>
                  <div className="bg-orange-100 shadow-md p-3 rounded-md text-center hover:bg-blue-500 hover:bg-opacity-50 transition duration-500 hover:scale-110 space-y-2">
                    <div className="flex items-center justify-evenly">
                      <FaUsersBetweenLines className="text-[25px] text-orange-500" />
                      <h1 className="text-xl font-semibold"> Elite Members </h1>
                    </div>
                    <p>
                      Exclusive customer service hotline for premium
                      members.Faster response times and early access to new
                      products.
                    </p>
                  </div>
                  <div className="bg-purple-100 shadow-md p-3 rounded-md text-center hover:bg-blue-500 hover:bg-opacity-50 transition duration-500 hover:scale-110 space-y-2">
                    <div className="flex items-center justify-evenly">
                      <VscFeedback className="text-[25px] text-orange-500" />
                      <h1 className="text-xl font-semibold">
                        Customer Feedback{" "}
                      </h1>
                    </div>
                    <p>
                      Regularly ask for feedback and implement changes.Follow up
                      with customers after purchases to enhance their
                      experience.
                    </p>
                  </div>
                </div>
              </Marquee>

              <div className="">
                <div className="grid grid-cols-2 p-10 gap-10  items-center ">
                  <img src="/cus.jpg" alt="" className="h-[400px] block" />

                  <p className="text-md">
                     we believe in delivering a seamless and hassle-free
                    shopping experience. With Nearby PREMIUM ELITE, you get
                    personalized assistance, priority support, and expert
                    guidance right in your neighborhood. Whether it's product
                    recommendations, instant troubleshooting, or easy returns,
                    our dedicated elite service partners ensure that you receive
                    top-notch support whenever you need it. Enjoy the luxury of
                    exclusive care, fast response times, and the convenience of
                    doorstep solutions—because premium shopping deserves premium
                    support!
                  </p>
                </div>
                <div className="grid grid-cols-2 p-10 gap-10 items-center ">
                  <p className="text-md">
                    A happy customer experience is at the heart of ZPE’s
                    mission. With Nearby PREMIUM ELITE, we go beyond just
                    selling products—we ensure that every interaction leaves you
                    satisfied and stress-free. Our personalized assistance and
                    expert guidance make shopping effortless, while priority
                    support guarantees that your concerns are addressed
                    instantly. From tailored recommendations to smooth
                    troubleshooting and hassle-free returns, our elite service
                    partners are always ready to assist you. Enjoy the peace of
                    mind that comes with fast response times, exclusive care,
                    and doorstep solutions. At ZPE, we don’t just meet
                    expectations—we exceed them, making every customer
                    experience truly exceptional!
                  </p>
                  <div className="flex  justify-end">
                    <img
                      src="/Happy-Customer.jpg"
                      alt=""
                      className="h-[400px] block "
                    />
                  </div>
                </div>
              </div>
              <div></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default authRoute(Elite);
