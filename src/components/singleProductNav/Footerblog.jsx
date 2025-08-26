import { ImageUrl } from '@/utils/ImageUrl';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react'

export const Footerblog = () => {
  const [data, setData] = useState([])
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  async function blogs() {
    const res = await fetch("https://zcom-node-server.onrender.com/zcom/blog")
    const data = await res.json();
    setData(data?.data)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing after first load
        }
      },
      { root: null, threshold: 0.2 } // Trigger when 20% of the component is visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      blogs()
    }
  }, [isVisible])

  return (
    <div className='bg-blog' ref={sectionRef}>
      <div className='mx-auto md:mx-5 max-w-[95%] mb-5'>
        <h1 className='font-bold container text-3xl mx-auto opacity-70 mb-2' >Blogs</h1>

        <div className='grid md:grid-cols-3 gap-5  m-auto relative justify-center'>
          {
            data && data.length > 0 && data.map((val, i) => {
              return <div key={i}>
                <Link href='/About/Blog'>

                  <div className='  relative  shadow-xl  '>
                    <img src={ImageUrl + val?.image} className='h-[250px] w-full object-cover ' alt="" />
                    <div className='flex justify-center'>
                      <h3 className='absolute bottom-3 border  py-3 px-20 bg-slate-100 rounded font-bold 
             transition ease-out hover:shadow-lg hover:translate-y-1  hover:scale-105'>{val?.title}</h3>
                    </div>
                  </div>
                </Link>
              </div>
            })
          }
          {
            data?.length == 0 &&
            <>
              <div className='h-[250px] w-full animate-pulse bg-gray-400 rounded-md'>
              </div>
              <div className='h-[250px] w-full animate-pulse bg-gray-400 rounded-md'>
              </div>
              <div className='h-[250px] w-full animate-pulse bg-gray-400 rounded-md'>
              </div>
            </>
          }
        </div>
      </div>
    </div>
  )
}
export default Footerblog