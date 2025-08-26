import React,  from "react";

const AboutWarranty = () => {
  return (
    <>
      <div className="p-10">
        <div className="border shadow-md border-gray-200 space-y-2">
          <div className="flex flex-col md:flex-row justify-center items-center md:space-x-5">
            <div className="text-center md:text-left">
              <h2 className="text-4xl my-5 font-bold">Warranty Information</h2>
              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero
                deserunt possimus doloremque in asperiores <br /> repellendus
                cupiditate itaque alias tempora ipsa.
              </p>
            </div>
            <img
              src="/Warrenty.jpg"
              alt="Warranty"
              className="w-[200px] mx-5 mt-5 md:mt-0"
            />
          </div>

          <div className="flex flex-col md:flex-row gap-5 mt-14">
            <div className="w-full md:w-1/2 transition duration-700 ease-out-in text-black border ml-2 shadow-md px-10 py-10 hover:text-blue-950 font- hover:bg-orange-300 rounded">
              <h1 className="text-3xl text-center font-semibold py-5">
                Product Warranty Overview
              </h1>
              <p className="font-thin p-5 text-center">
                Thank you for choosing us. We stand behind the quality and
                performance of our product. As part of our commitment to
                customer satisfaction, your product comes with a 2-year limited
                warranty from the date of purchase.
              </p>
            </div>

            <div className="w-full md:w-1/2 text-black border shadow-md px-10 py-10 hover:text-orange-300 hover:bg-blue-950 rounded mr-2">
              <h1 className="text-3xl text-center font-semibold p-5">
                Additional Resources
              </h1>
              <p className="font-thin p-5 text-center">
                Thank you for choosing us. We stand behind the quality and
                performance of our product. As part of our commitment to
                customer satisfaction, your product comes with a 2-year limited
                warranty from the date of purchase.
              </p>
            </div>
          </div>

          <div className="w-full text-black border shadow-md px-12 py-10 hover:text-orange-300 hover:bg-blue-950 rounded">
            <h1 className="text-3xl text-center font-bold p-5">
              Warranty Coverage
            </h1>
            <p className="text-center font-thin">
              To expedite any future service requests and stay updated on
              potential product recalls or updates, we highly recommend
              registering your product’s warranty.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutWarranty;
