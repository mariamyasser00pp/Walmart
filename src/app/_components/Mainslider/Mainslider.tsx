"use client";
import React from 'react';
import img1 from "../../../../public/images/slider-image-1.jpeg";
import img2 from "../../../../public/images/slider-image-2.jpeg";
import img3 from "../../../../public/images/slider-image-3.jpeg";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';
import { Autoplay } from 'swiper/modules';
import Image from 'next/image';

export default function Mainslider() {
  return (
    <div className='container w-[80%] mx-auto my-5 flex gap-4'>
      {/* الجزء الكبير من السلايدر */}
      <div className='w-3/4'>
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          modules={[Autoplay]}
          autoplay={{ delay: 3000 }}
        >
          <SwiperSlide>
            <Image
              alt='Slider Image 1'
              src={img1}
              className='object-cover w-full h-[400px] rounded'
              priority
            />
          </SwiperSlide>
          <SwiperSlide>
            <Image
              alt='Slider Image 2'
              src={img2}
              className='object-cover w-full h-[400px] rounded'
              priority
            />
          </SwiperSlide>
          <SwiperSlide>
            <Image
              alt='Slider Image 3'
              src={img3}
              className='object-cover w-full h-[400px] rounded'
              priority
            />
          </SwiperSlide>
        </Swiper>
      </div>

      {/* الجزء الصغير على اليمين */}
      <div className='w-1/4 flex flex-col gap-4'>
        <Image
          alt='Slider Small 1'
          src={img2}
          className='object-cover w-full h-[200px] rounded'
        />
        <Image
          alt='Slider Small 2'
          src={img3}
          className='object-cover w-full h-[200px] rounded'
        />
      </div>
    </div>
  );
}
