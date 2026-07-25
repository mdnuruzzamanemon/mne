'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Navigation, Autoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const photos = [
  { src: '/myphotos/achieve.jpg', title: 'Achievement Milestone' },
  { src: '/myphotos/akh.jpg', title: 'Professional Moments' },
  { src: '/myphotos/award.jpg', title: 'Excellence Award' },
  { src: '/myphotos/gub.jpg', title: 'University Life' },
  { src: '/myphotos/gub2.jpg', title: 'Campus Events' },
  { src: '/myphotos/kormi.jpg', title: 'Team Collaboration' },
  { src: '/myphotos/setup.jpeg', title: 'Creative Workspace' },
  { src: '/myphotos/meet.jpg', title: 'Tech Networking' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-label" style={{ margin: '0 auto 12px' }}>Gallery</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '16px' }}>
            Interactive <span className="gradient-text">Showcase</span>
          </h2>
        </div>
      </div>

      <div className="gallery-swiper-wrap">
        <Swiper
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          spaceBetween={20}
          pagination={{ clickable: true }}
          navigation={true}
          autoplay={{ delay: 3000, disableOnInteraction: true, pauseOnMouseEnter: true }}
          loop={true}
          modules={[Pagination, Navigation, Autoplay]}
          className="gallery-swiper"
        >
          {photos.map((photo, i) => (
            <SwiperSlide key={i} className="gallery-slide">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.title}
                className="gallery-img"
              />
              <div className="gallery-caption">
                <span>{photo.title}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .gallery-section {
          background: var(--bg-secondary);
          overflow: hidden;
          padding-bottom: 80px;
        }

        .gallery-swiper-wrap {
          width: 100%;
          padding: 16px 0 64px;
        }

        /*
          KEY RULES:
          - height: fixed (same for every slide)
          - width: auto  (shrinks/grows with each image's natural aspect ratio)
          - NO effect plugin  →  Swiper respects width: auto correctly
        */
        .gallery-swiper {
          width: 100%;
          /* allow slides to overflow section visually for the film-strip feel */
          overflow: visible !important;
          /* Controls ONLY the arrow icon size — button bg stays 48px */
          --swiper-navigation-size: 12px;
        }

        .gallery-swiper .swiper-wrapper {
          align-items: center;
        }

        .gallery-slide {
          /* Fixed height — identical for every image */
          height: 420px !important;
          /* Free width — determined by image's natural aspect ratio */
          width: auto !important;
          flex-shrink: 0;
          border-radius: 16px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.45);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          cursor: grab;
        }

        .gallery-slide:active {
          cursor: grabbing;
        }

        /* Slightly shrink non-active slides for depth feel */
        .gallery-swiper .swiper-slide:not(.swiper-slide-active) {
          transform: scale(0.9);
          opacity: 0.65;
        }

        .gallery-swiper .swiper-slide-active {
          transform: scale(1);
          opacity: 1;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.65);
        }

        .gallery-img {
          display: block;
          /* height fills the slide's fixed height */
          height: 100%;
          /* width is fully auto — no crop, full image visible */
          width: auto;
          border-radius: 16px;
        }

        .gallery-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 48px 20px 16px;
          background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%);
          color: #fff;
          font-weight: 600;
          font-size: 0.9rem;
          opacity: 0;
          transform: translateY(8px);
          transition: all 0.35s ease;
          border-radius: 0 0 16px 16px;
        }

        .gallery-slide:hover .gallery-caption {
          opacity: 1;
          transform: translateY(0);
        }

        /* Navigation arrows */
        .gallery-swiper .swiper-button-next,
        .gallery-swiper .swiper-button-prev {
          color: #fff;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          transition: all 0.3s ease;
          top: 50%;
        }
        .gallery-swiper .swiper-button-next svg,
        .gallery-swiper .swiper-button-prev svg{
          width: 30px;
          height: 30px;
        }

        .gallery-swiper .swiper-button-next:hover,
        .gallery-swiper .swiper-button-prev:hover {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          box-shadow: 0 0 18px rgba(108, 99, 255, 0.5);
        }

        .gallery-swiper .swiper-button-next::after,
        .gallery-swiper .swiper-button-prev::after {
          font-size: 10px;
          font-weight: 800;
          line-height: 1;
        }

        /* Pagination dots */
        .gallery-swiper .swiper-pagination {
          bottom: -44px;
        }

        .gallery-swiper .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.3);
          opacity: 1;
          width: 7px;
          height: 7px;
          transition: all 0.3s ease;
        }

        .gallery-swiper .swiper-pagination-bullet-active {
          background: var(--accent-primary);
          width: 22px;
          border-radius: 10px;
        }

        @media (max-width: 768px) {
          .gallery-slide {
            height: 300px !important;
          }
          .gallery-swiper .swiper-button-next,
          .gallery-swiper .swiper-button-prev {
            display: none;
          }
          .gallery-caption {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 480px) {
          .gallery-slide {
            height: 230px !important;
          }
        }
      `}</style>
    </section>
  )
}
