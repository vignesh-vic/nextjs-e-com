import React from 'react'
import Carousel from './Carousal'
import { ImageUrl } from '@/utils/ImageUrl'
import Link from 'next/link'

const React_Banner = ({ banners }) => {

  

  return (
    <div className='rounded-md flex flex-wrap z-0' >

      <>
        {banners ? <Carousel autoSlide={true} autoSlideInterval={6000} className="rounded-md">
          {
            banners?.map((slide, i) => (
              <Link href={slide?.link || ""} key={i} target='_blank'>
                <img key={i} src={ImageUrl + slide.banner}
                  className='h-[300px] lg:h-[350px]  w-[100%] overflow-hidden z-0 rounded-md border border-gray-300' />

              </Link>
            ))
          }
        </Carousel> : null}
      </>

    </div>
  )
}

export default React_Banner
