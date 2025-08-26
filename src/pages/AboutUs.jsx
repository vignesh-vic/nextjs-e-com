import React from 'react';

export const Aboutus = () => {
  return (
    <>
      <div>
        <div className="bg-white py-12">
          <h1 className="text-3xl md:text-5xl font-bold text-center mb-10">
            Get to know Zetbazar.
          </h1>
          <div className="flex flex-col md:flex-row justify-center gap-6 px-8 overflow-hidden">
            {/* Card 1 */}

            <div className="relative md:w-64 w-full rounded-3xl overflow-hidden shadow-lg group">
              <div className="absolute inset-0 bg-black bg-opacity-60 group-hover:bg-opacity-25 transition duration-500"></div>
              <img
                src="/zb1.jpg"
                alt="Powerful Possibilities"
                className="w-full h-[300px] md:h-[500px] object-cover"
              />
              <div className="absolute top-6 left-6 text-white z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h3 className="text-sm font-semibold">Zet Intelligence</h3>
                <p className="text-2xl font-bold mt-2">Powerful possibilities.</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white  p-6">
                <p className="text-xl font-bold">Efficiency</p>
                <p className="text-lg">At the core of innovation</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative md:w-64 w-full rounded-3xl overflow-hidden shadow-lg group">
              <div className="absolute inset-0 bg-black bg-opacity-60 group-hover:bg-opacity-25 transition duration-500"></div>
              <img
                src="/zb2.jpg"
                alt="Powerful Possibilities"
                className="w-full h-[300px] md:h-[500px] object-cover "
              />
              <div className="absolute top-6 left-6 text-white z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h3 className="text-sm font-semibold">Cutting-Edge Products</h3>
                <p className="text-2xl font-bold mt-2">Explore our finest selections.</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white  p-3">
                <p className="text-xl font-bold">Quality</p>
                <p className="text-lg">Unmatched and Unparalleled</p>
              </div>
            </div>

            {/* Card 3 */}

            <div className="relative md:w-64 w-full rounded-3xl overflow-hidden shadow-lg group">
              <div className="absolute inset-0 bg-black bg-opacity-60 group-hover:bg-opacity-25 transition duration-300"></div>
              <img
                src="/zb3.jpg"
                alt="Powerful Possibilities"
                className="w-full h-[300px] md:h-[500px] object-cover"
              />
              <div className="absolute top-6 left-6 text-white z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h3 className="text-sm font-semibold">Speed and Reliability</h3>
                <p className="text-2xl font-bold mt-2">Fast delivery that lasts.</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white  p-3">
                <p className="text-xl font-bold">Speed</p>
                <p className="text-lg">Delivered on time, every time</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="relative md:w-64 w-full rounded-3xl overflow-hidden shadow-lg group">
              <div className="absolute inset-0 bg-black bg-opacity-60 group-hover:bg-opacity-25 transition duration-500"></div>
              <img
                src="/zb4.jpg"
                alt="Powerful Possibilities"
                className="w-full h-[300px] md:h-[500px] object-cover"
              />
              <div className="absolute top-6 left-6 text-white z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h3 className="text-sm  font-semibold">Innovation</h3>
                <p className="text-xl font-bold mt-2">
                  Beautiful and practical by design.</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white  py-6">
                <p className="text-xl px-2 font-bold">Innovation</p>
                <p className="text-lg px-2">Always ahead of the curve</p>
              </div>
            </div>
          </div>

          {/* Middle text Style Section */}
          <div className="text-center mt-20 px-8">
            <h3 className="text-xl font-semibold mb-4">Zetbazar for Everyone</h3>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Shop as one. <br /> Or one thousand.
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Zetbazar's technology and services work together to empower
              individuals and businesses with the flexibility and efficiency to get
              things done — whether you're shopping for yourself or managing bulk
              orders for your enterprise.
            </p>
          </div>

          {/* Small Business and Enterprise Section Two */}
          <div className="flex flex-col md:flex-row justify-center gap-6 px-8 mt-10">
            {/* Full Width Small Business Image */}
            <div className="relative w-full rounded-xl overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-black bg-opacity-50"></div>
              <img
                src="/zb5.jpg"
                alt="Small Business"
                className="w-full  h-[300px] md:h-[400px] object-cover"
              />
              <div className="absolute top-6 left-6 text-white z-10">
                <h3 className="text-sm font-semibold">Small Business</h3>
                <p className="text-2xl font-bold mt-2">Simplicity at work.</p>
                <a href="#" className="text-blue-400 mt-4 block">
                  Learn more &gt;
                </a>
              </div>
            </div>
          </div>

          <div className="p-8 text-3xl md:text-5xl font-bold ">
            <h1>
              Why ZetBazar is the best
              <br />
              <span>place to shop online.</span>
            </h1>
          </div>

          <div className="bg-gray-200 w-full sm:80 flex items-center justify-center rounded-2xl mx-auto">
            <div className="flex flex-col md:flex-row justify-center gap-6 px-8 py-4">
              <div className="w-full md:w-80 h-56 p-6 bg-white rounded-3xl shadow-lg">
                <h3 className="text-2xl font-bold">Save with Zetbazar Deals</h3>
                <p className="mt-4 text-gray-600">
                  Get exclusive discounts and offers across all categories.
                </p>
              </div>

              <div className="w-full md:w-80 h-56 p-6 bg-white rounded-3xl shadow-lg">
                <h3 className="text-2xl font-bold">Flexible Payment Options</h3>
                <p className="mt-4 text-gray-600">
                  Choose convenient payment methods tailored to your needs.
                </p>
              </div>

              <div className="w-full md:w-80 h-56 p-6 bg-white rounded-3xl shadow-lg ">
                <h3 className="text-2xl font-bold">Fast & Reliable Delivery</h3>
                <p className="mt-4 text-gray-600">
                  Enjoy fast, reliable delivery to your doorstep with Zetbazar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Aboutus;
