import React from 'react'

const Loading = () => {
  return (
      <div className=" w-full animate-pulse  rounded-md p-5 space-y-3 md:p-14">
          <div className="sm:flex animate-pulse space-x-8 w-[80%] ">
              <div className="hidden lg:block space-y-5">
                  <div className="w-24 h-20   bg-gray-200"></div>
                  <div className="w-24 h-20   bg-gray-200"></div>
                  <div className="w-24 h-20   bg-gray-200"></div>
                  <div className="w-24 h-20   bg-gray-200"></div>
              </div>

              <div className="w-full h-[280px] md:size-64 lg:size-96 bg-gray-200 "></div>

              <div className="flex-1 space-y-6 py-1 mt-3 ">
                  <div className="h-3 md:h-5 rounded bg-gray-200"></div>
                  <div className="space-y-4 ">
                      <div className="grid grid-cols-3 gap-4">
                          <div className="col-span-1 h-3 rounded    bg-gray-200"></div>
                          <div className="col-span-1 h-3 rounded    bg-gray-200"></div>
                          <div className="col-span-1 h-3 rounded    bg-gray-200"></div>
                      </div>
                      <div className="h-3 rounded    bg-gray-200"></div>
                      <div className="h-3 w-28 md:w-60 rounded    bg-gray-200"></div>
                      <div className="flex gap-5">
                          <div className="h-8 w-24 rounded    bg-gray-200"></div>
                          <div className="h-8 w-24 rounded    bg-gray-200"></div>
                          <div className="h-8 w-24 rounded    bg-gray-200"></div>
                      </div>
                      <div className="hidden md:flex gap-x-8    ">
                          <div className=" h-14 w-14 rounded-full    bg-gray-200"></div>
                          <div className=" h-14 w-14 rounded-full    bg-gray-200"></div>
                          <div className="h-14 w-14 rounded-full    bg-gray-200"></div>
                          <div className="h-14 w-14  rounded-full    bg-gray-200"></div>
                      </div>
                      <div className="hidden  lg:block md:h-16 w-72 rounded    bg-gray-200"></div>
                      <div className="hidden lg:flex gap-10">
                          <div className="h-14 w-16 rounded    bg-gray-200"></div>
                          <div className="h-14 w-16 rounded    bg-gray-200"></div>
                          <div className="h-14 w-16 rounded    bg-gray-200"></div>
                          <div className="h-14 w-16 rounded    bg-gray-200"></div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  )
}

export default Loading
