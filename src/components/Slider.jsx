import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export const Slider = ({ items }) => (
  <Swiper modules={[Navigation, Pagination]} spaceBetween={20} slidesPerView={1} navigation pagination={{ clickable: true }}>
    {items.map((item, idx) => (
      <SwiperSlide key={idx}>{item}</SwiperSlide>
    ))}
  </Swiper>
);