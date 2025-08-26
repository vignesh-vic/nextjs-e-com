import MergeNav from '@/components/homePage/mergeNav'
import React, { useState } from 'react'

export const Contactus = () => {
    const [users,setUsers]=useState([])
    const [userInfo,setUserInfo]=useState({
        firstname:" ",
        lastname:"",
        companyemail:"",
        phonenumber:"",
        companysize:"",
        location:"",
    })

        const handlechange=(e)=>{
        // setUserInfo((prev)=>({...prev, [event.target.name]:event.target.value}))
        const {name,value}=e.target
        setUserInfo((prev)=>({
            ...prev, 
            [name]:value
        }))

        }
    
        const handlesubmit=()=>{
        }
       

  return (
   <>
     <div className='relative mb-20'>
      <div className='h-[40vh] bg-stone-200'></div>
      <div className='h-[40vh] bg-slate-100'></div>
      <div className='absolute top-0 grid grid-cols-2 w-full'>
        <div className='flex-1 m-10'>
            <h1 className='text-black font-semibold text-3xl  '>Talk with our sales <br />team</h1>
        </div>
        
        <div className='flex-1  m-5 bg-white h-[600px] rounded shadow-lg shadow-gray-700 '>
            
            <div className='grid grid-cols-4 mt-10 items-center m-2 '>
                <lable className='block ml-2 text-gray-400 font-medium col-span-1'for='email'>First Name*</lable>
                <input name="firstname" onChange={handlechange} type="text" value={userInfo.name} id='first-name ' placeholder='Enter FirstName ' className='outline-none h-10 p-1 rounded col-span-3 border border-gray-400' />
            </div>

            <div className='grid grid-cols-4  mt-10 items-center m-2 '>
                <lable className='block ml-2 text-gray-400 font-medium col-span-1'for='email'>Last Name*</lable>
                          <input name="lastname" onChange={handlechange} type="text" value={userInfo.name} id='last-name ' placeholder='Enter lastName ' className='outline-none h-10 p-1 rounded col-span-3 border border-gray-400' />
            </div>

            <div className='grid grid-cols-4 mt-10 items-center m-2 '>
                <lable className='block ml-2 text-gray-400 font-medium col-span-1'for='email'>Company Email*</lable>
                <input name="companyemail" onChange={handlechange} type="email" value={userInfo.name} id='email ' placeholder='Enter Email ' className=' outline-none h-10 p-1 rounded col-span-3 border border-gray-400' />
            </div>

            <div className='grid grid-cols-4  mt-10 items-center m-2 '>
                <lable className='block ml-2 text-gray-400 font-medium col-span-1 'for='email'>Phone Number*</lable>
                <input name="phonenumber" onChange={handlechange} type="tel" value={userInfo.name}  id='phonenumber ' placeholder='Enter Phone ' className='ourline-none h-10 p-1 rounded col-span-3 border border-gray-400' />
            </div>

            <div className='grid grid-cols-4  mt-10 items-center m-2 '>
                <lable className='block ml-2 text-gray-400 font-medium col-span-1'for='email'>Company Size*</lable>
                <input name="companysize" onChange={handlechange} type="text" value={userInfo.name} id='company-size ' placeholder=' ' className=' outline-none h-10 p-1 rounded col-span-3 border border-gray-400' />
            </div>

            <div className='grid grid-cols-4  mt-10 items-center m-2 '>
                <lable className='block ml-2 text-gray-400 font-medium col-span-1'for='email'>Location*</lable>
                <input name="location" onChange={handlechange} type="text" value={userInfo.name} id='company-size ' placeholder=' '  className=' outline-none h-10 p-1 rounded col-span-3 border border-gray-400' />
            </div>
            
            <div className='text-center m-10 '>
                <button onClick={handlesubmit} className='border rounded bg-black  text-white font-medium ml-16 p-2 '>Submit</button>
                <button onClick={handlesubmit} className='border rounded bg-black  text-white font-medium ml-10 p-2 '>Clear</button>
            </div>
        </div>
        
      </div>
                        
    </div>
   </>
  )
}
export default Contactus