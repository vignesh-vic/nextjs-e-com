import React from "react";

const AppAdBanner = () => {
  return (
    <div className='mt-[85px]'>
      <div className=' bg-bgAppAddImage bg-cover flex items-center w-full h-[269px]  relative '>
        <div className='p-4 md:px-8'>
          <div className='py-2 '>
            <h1 className='text-white pl-3 md:pl-0 font-bold text-[30px] md:text-[45px] lg:text:[50px] flex flex-wrap  max-w-[90%] md:max-w-[100%]'>
              For Better Experience
            </h1>
            <h2 className='text-white text-[16px] mt-4 md:mt-0  font-bold md:text-[25px] lg:text-[30px]  pl-3 md:pl-0 flex flex-wrap  max-w-[70%] '>
              Use Our Mobile App
            </h2>
          </div>
          <div className='my-4'>
            <h3 className='text-orange-300 text-[18px]  pl-3 md:pl-0'>
              Coming Soon
            </h3>
            <div className='flex pl-2 md:pl-0  pt-2 '>
              <img src='/homePageImages/play_store.png' className='w-[70px] h-[30px] sm:w-[200px]  md:w-[210px]   sm:h-[48px] md:h-[52px]  lg:block' alt="playStore" />
              <img src='/homePageImages/app_store.png' className='w-[70px] h-[30px] sm:w-[200px] sm:h-[48px]  md:h-[52px]  lg:block ' alt="app_store" />
            </div>
          </div>
        </div>
        <img src="/mobile-bg.png" className=' mb-[20px] h-[300px] w-[215px] md:-top-10 -top-8 absolute right-2  
                md:w-[300px]  md:h-[309px] ' />
      </div >
    </div>
  );
};

export default AppAdBanner;
