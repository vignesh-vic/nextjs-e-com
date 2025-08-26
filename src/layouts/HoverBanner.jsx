import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

function HoverBanner() {
  const [progress, setProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center items-center">
      <div className="pt-10 pb-5 px-3 bg-gray-100   rounded-md shadow-md">
        <div className="relative w-72 h-72">
          <div>
            <div
              className={`absolute  w-full h-full ${
                progress === 100 ? "hidden" : "animate-orderBounce"
              }`}
            >
              <div
                className="absolute text-4xl pt-4"
                style={{
                  left: "144px",
                  top: "96px",
                  transform: "translate(-50%, -50%)",
                }}
              >
                <img
                  src="/shopping-cart.png"
                  className="w-10 h-10 animate-spinSlow text-yellow-400 drop-shadow-lg"
                  alt="shopping cart"
                />
              </div>
              <div
                className="absolute text-3xl pt-4"
                style={{ left: "72px", top: "144px" }}
              >
                <img
                  src="/web-shopping.png"
                  className="w-10 h-10 text-orange-400 drop-shadow-lg"
                  alt="web shopping"
                />
              </div>
              <div
                className="absolute text-3xl pt-4"
                style={{ left: "192px", top: "144px" }}
              >
                <img
                  src="/shopping.png"
                  className="w-10 h-10 text-blue-400 drop-shadow-lg"
                  alt="shopping"
                />
              </div>
            </div>
            <div
              className={`absolute rounded bg-white bg-opacity-30 ${
                progress === 100 ? "hidden" : ""
              }`}
              style={{
                bottom: "72px",
                left: "144px",
                transform: "translateX(-50%)",
                width: "208px",
                height: "8px",
              }}
            >
              <div
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 transition-all duration-300"
                style={{ width: `${progress * 2.08}px` }}
              ></div>
            </div>
            <div
              className={`absolute text-center  text-blue-950 text-xl animate-pulse ${
                progress === 100 ? "hidden" : ""
              }`}
              style={{
                bottom: "30px",
                left: "144px",
                transform: "translateX(-50%)",
                width: "250px",
              }}
            >
              Confirming your order...
            </div>
          </div>

          {progress === 100 && (
            <div className="flex flex-col items-center space-y-3 p-5">
              <div className="text-center pt-5">
                <img
                  src="/success.png"
                  className="animate-orderBounce w-[150px]"
                  alt="success"
                />
              </div>
              <div className="text-2xl py-1 w-[200px]">Order Successful</div>
              <div className="flex gap-5">
                <button
                  className="bg-gray-200 px-4 py-2 text-gray-500 rounded-md shadow-md border"
                  onClick={() => router.push("/account/orders")}
                >
                  View Order
                </button>
                <button
                  onClick={() => router.push("/")}
                  className="bg-orange-400 px-4 py-2 text-white rounded-md shadow-md border"
                >
                  Thank You
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HoverBanner;
