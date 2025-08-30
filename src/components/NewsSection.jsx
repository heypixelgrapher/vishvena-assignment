// src/components/NewsSection.jsx
import React from 'react';

// Swiper components and modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

// --- THIS IS THE MOST IMPORTANT PART ---
// These lines import the styles that make the carousel work.
import 'swiper/css';
import 'swiper/css/pagination';
// ------------------------------------

import './NewsSection.css'; // Your custom styles

// Import images
import postImage1 from '../assets/iot_a_6.webp';
import postImage2 from '../assets/iot_a_7.webp';
import postImage3 from '../assets/ip_a_1.webp';
import postImage4 from '../assets/ip_a_2.webp';
import postImage5 from '../assets/iot_a_2.webp';
import postImage6 from '../assets/iot_a_3.webp';

const postsData = [
  { image: postImage1, title: 'The Top IoT Devices You Need in Your Home' },
  { image: postImage2, title: 'How IoT is Reshape the Manufacturing Industry' },
  { image: postImage3, title: 'What Are the Current Issues Related to Intellectual Property' },
  { image: postImage4, title: 'The Future of Intellectual Property in the Digital Age' },
  { image: postImage5, title: 'Why IoT Integration is Essential for Businesses' },
  { image: postImage6, title: 'Unlocking the Potential of IoT in Education' },
];

const NewsSection = () => {
  return (
    <section className="news-wrapper">
      <div className="container">
        <h2 className="news-section-title">News & Updates</h2>
        <h3 className="news-section-subtitle">
          Check out some of our awesome projects with creative ideas and great design.
        </h3>
        
        <Swiper
          modules={[Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          pagination={{ clickable: true }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 3, spaceBetween: 30 }
          }}
          className="mySwiper"
        >
          {postsData.map((post, index) => (
            <SwiperSlide key={index}>
              <div className="post-card">
                <figure className="post-image-container">
                  <a href="#">
                    <img src={post.image} alt={post.title} />
                    <div className="post-card-overlay">
                      <h5>Read More</h5>
                    </div>
                  </a>
                </figure>
                <h2 className="post-title">
                  <a href="#">{post.title}</a>
                </h2>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default NewsSection;