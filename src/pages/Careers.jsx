import React from 'react'
import { IoLocationSharp } from "react-icons/io5";
// import Careers2 from './Careers2';


export const Careers = () => {
    return (
        <>
            <div>
                {/* First Banner Section */}
                <div className='p-5 bg-gray-700 h-44 relative'>
                    <h1 className='font-bold text-white text-[30px]'>Find Jobs</h1>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <input
                            type="text"
                            className='outline-orange-400 w-full sm:w-[500px] h-[40px] rounded p-2'
                            placeholder='Search for job by title or keywords'
                        />
                        <div className="flex sm:mx-5 my-3 sm:my-0">
                            <input
                                type="text"
                                className='outline-orange-400 w-full sm:w-[300px] h-[40px] rounded p-2'
                                placeholder='Location'
                            />
                            <button className='mt-3 sm:mt-0 sm:ml-3 border rounded border-orange-400 h-10 p-1 text-white font-normal'>
                                Search
                            </button>
                        </div>
                    </div>
                </div>

                {/* Second Banner Section */}
                <div className='bg-slate-100 m-4 sm:m-14 text-center rounded'>
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-1 justify-center">
                        <div className='text-blue-950 font-normal border rounded p-5 w-full sm:w-[30%]'>
                            <h1 className='text-2xl mb-4'>Opportunities for students</h1>
                            <h2>Learn about, search for, and apply to internships and full-time opportunities for students.</h2>
                            <button className='m-2 p-2 border rounded border-orange-400 font-medium hover:text-orange-600'>
                                View open jobs
                            </button>
                        </div>

                        <div className="text-blue-950 font-normal p-5 w-full sm:w-[30%]">
                            <h1 className="text-2xl mb-4">Warehouse and Hourly Jobs</h1>
                            <h2>Search open jobs and learn about job opportunities at warehouses and stores.</h2>
                            <button className='m-2 p-2 border rounded border-orange-400 font-medium hover:text-orange-600'>
                                View open jobs
                            </button>
                        </div>

                        <div className='text-blue-950 font-normal border rounded p-5 w-full sm:w-[30%]'>
                            <h1 className='text-2xl mb-4'>Software Developments</h1>
                            <h2>Explore job opportunities and what it's like to be a software engineer.</h2>
                            <button className='m-2 p-2 border rounded border-orange-400 font-medium hover:text-orange-600'>
                                View open jobs
                            </button>
                        </div>
                    </div>
                </div>

                {/* Third Banner Section */}
                <div className='bg-orange-300 h-[200px] text-blue-950 py-3 px-3 sm:m-4 sm:px-10'>
                    <h1 className='font-semibold text-2xl p-2'>Why We Do It</h1>
                    <h2 className='font-semibold text-xl p-2'>Because we care deeply.</h2>
               
                </div>

                {/* Fourth Banner Section */}
                <div className="flex flex-col sm:flex-row border container mx-auto m-4 sm:m-10">
                    <div className="w-full sm:w-[500px] ml-10 my-10 sm:m-28">
                        <h1 className='text-4xl sm:text-5xl mt-3 text-orange-400 font-thin'>Benefits</h1>
                        <p className='text-blue-950 mt-5 font-extralight'>
                            Chronobiology is the study of biological rhythms, variations of the timing and duration of biological
                            activity in living organisms. AYO is working on translating chronobiology clinical research into practical applications.
                        </p>
                    </div>
                    <div>
                        <img src="/pexels.jpg" className='rounded-xl my-14 mx-auto h-[300px] sm:h-[500px] w-full sm:w-[500px]' alt="" />
                    </div>
                </div>

                {/* Fifth Banner Section */}
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 m-4 sm:m-10'>
                    <div className='border rounded border-orange-100 p-3'>
                        <img src="pexels.jpg" className='h-[200px] mx-auto' alt="" />
                        <h1 className='font-semibold text-2xl text-center mt-2'>Teams</h1>
                        <button className='text-blue-600 font-normal mx-auto block m-5'>See all teams</button>
                    </div>
                    <div className='border rounded border-orange-100 p-3'>
                        <img src="job.jpg" className='h-[200px] mx-auto' alt="" />
                        <h1 className='font-semibold text-2xl text-center mt-2'>Job Categories</h1>
                        <button className='text-blue-600 font-normal mx-auto block m-5'>See all teams</button>
                    </div>
                    <div className='border rounded border-orange-100 p-3'>
                        <img src="location.jpg" className='h-[200px] mx-auto' alt="" />
                        <h1 className='font-semibold text-2xl text-center mt-2'>Locations</h1>
                        <button className='text-blue-600 font-normal mx-auto block m-5 underline'>See all teams</button>
                    </div>
                </div>

                {/* Our Community Section */}
                <div className='bg-black text-center text-white m-10 p-5'>
                    <h1 className='font-bold text-2xl'>Our Community</h1>
                  
                    <img src="/teams.jpg" className='mt-10 mx-auto rounded h-[300px] sm:h-[500px] w-full sm:w-[90%]' alt="" />
                    <div>
                        <h1 className='font-medium mt-5'>Join Us</h1>
                        <p className='font-medium'>Accelerate the world's transition to sustainable energy</p>
                        <button className='text-white border rounded p-2 m-2 w-full sm:w-44 border-orange-400'>View Job</button>
                        <button className='text-white border rounded p-2 m-2 w-full sm:w-44 border-orange-400'>View Internship</button>
                    </div>
                </div>
            </div>
        </>

    )
}
export default Careers