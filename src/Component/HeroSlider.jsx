import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HeroSlider() {
  const slides = [
    {
      id: 1,
      title: "Keep Your Pets Warm & Loved",
      text: "This winter, wrap your furry friends in cozy care. Our grooming, wellness, and comfort packages ensure every paw stays happy and warm.",
      img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?q=80&w=1200&auto=format&fit=crop",
      btnText: "Book a Session",
    },
    {
      id: 2,
      title: "Gentle Care for Your Best Friend",
      text: "From soft blankets to warm baths — we make every moment special. Because your pets deserve the gentlest touch during the cold season.",
      img: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=1200&auto=format&fit=crop",
      btnText: "Explore Services",
    },
    {
      id: 3,
      title: "Winter Wellness Starts Here",
      text: "Pamper your pets with health checks, spa treatments, and warm snuggles. Discover a season full of comfort and care.",
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
      btnText: "Get Started",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-amber-50 to-amber-100">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={50}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="rounded-2xl shadow-2xl max-w-7xl mx-auto mt-8 overflow-hidden"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 px-6 md:px-12 py-12 bg-white/60 backdrop-blur-md">
              {/* Text Content */}
              <div className="space-y-6 order-last md:order-first">
                <h1 className="text-4xl md:text-5xl font-extrabold text-amber-900">
                  {slide.title}
                </h1>
                <p className="text-lg text-amber-800 leading-relaxed max-w-md">
                  {slide.text}
                </p>
                <button className="btn btn-primary bg-amber-600 hover:bg-amber-700 border-none rounded-full px-8">
                  {slide.btnText}
                </button>
              </div>

              {/* Image */}
              <div className="flex justify-center">
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="w-full max-w-md rounded-2xl shadow-xl object-cover ring-4 ring-amber-100"
                  loading="lazy"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Decorative Snow Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/snow.png')] opacity-10" />
    </section>
  );
}
