import React, { memo, useState } from 'react'
import { IoMdAlert } from "react-icons/io";

const CancelModel = memo(({ isLoading, onClose, handleOk }) => {
    const [cancelReason, setCancelReason] = useState('')
    return (
        <div className=" ">
            {/* <h1 className="px-3 border-b border-gray-400  py-2 font-bold text-red-800">Confirmation</h1>
          <div className="p-3">
              <h2 className="text-md font-semibold text-gray-600">
                  Do you want to cancel this order?
              </h2>
          </div>
          <div className="flex p-5 justify-end mt-0 space-x-2">
              <button
                  onClick={onClose}
                  className="px-4 py-2 text-gray-800 bg-gray-200 rounded-md hover:bg-gray-300 transition"
              >
                  Cancel
              </button>
              <button
                  className="px-4 py-2 text-white  bg-orange-400 rounded-md hover:bg-orange-500 transition"
                  onClick={handleOk}
              >
                  {isLoading ? (
                      <div className="w-5 h-5 border-2 border-t-2 border-white  border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                      "Ok"
                  )}
              </button>
          </div> */}
            <div className='flex justify-center flex-col items-center py-8'>
                <IoMdAlert color='red' size={35} />
                <h2 className='py-2'>Are you sure you want to cancel this order?</h2>
                <p className='w-full px-5 py-5'>
                    <textarea
                        onChange={(e) => { setCancelReason(e.target.value.trim()) }}
                        name="message"
                        placeholder="Enter reason"
                        required
                        className="p-2  w-full h-22 border border-slate-400 text-black rounded-md outline-none"
                    ></textarea>
                </p>

                <div className='flex justify-between gap-10 px-5'>
                    <button className='border px-2 shadow-md rounded-sm p-1 text-sm' onClick={onClose}>Go back</button>
                    <button className=' shadow-md rounded-md px-2 text-sm bg-orange-500 text-white' onClick={() => { handleOk(cancelReason) }} >
                        
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-t-2 border-white  border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            "Ok"
                        )}
                        Yes, cancel</button>
                </div>
            </div>


        </div>
    )
})

export default CancelModel
