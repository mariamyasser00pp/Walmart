"use client";
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';
import { Autoplay } from 'swiper/modules';
import Image from 'next/image'; // ✅ استخدمنا Image من next/image

// 1️⃣ حددنا type للـ props
type Category = {
  _id: string;
  name: string;
  image: string;
};

type CategorySwiperProps = {
  data: Category[];
};

export default function CategorySwiper({ data }: CategorySwiperProps) {
  console.log(data);

  return (
    <div className='w-[80%] mx-auto'>
      <h1 className='text-slate-500 my-3'>Shop Popular Category</h1>
      <Swiper
        spaceBetween={0}
        slidesPerView={8}
        modules={[Autoplay]}
        autoplay={{ delay: 1000 }}
      >
        {data.map((category) => (
          <SwiperSlide key={category._id} className='flex flex-col items-center'>
            <Image
              src={category.image}
              width={120}
              height={120}
              className='object-cover rounded'
              alt={category.name}
            />
            <p className='font-bold text-center text-pink-600 mt-2'>{category.name}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
