
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, X, Quote } from 'lucide-react';

export const OurStoryTheirWordsVideoTestimonialsSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeVideoUrl, setActiveVideoUrl] = useState(null);
  const [activeVideoTitle, setActiveVideoTitle] = useState('');

  const testimonials = [
    {
      id: 1,
      title: "Peer into Satisfaction: Christina's Testimonial Video Shines Bright!",
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
    },
    {
      id: 2,
      title: "From Vision to Education | Client's Success Story with Sapphire...",
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
    },
    {
      id: 3,
      title: 'Discover why Andrew trusted Sapphire Software Solutions with...',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
    },
    {
      id: 4,
      title: 'From Vision to Healthcare Innovation | Client Success With...',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
    },
    {
      id: 5,
      title: "From Idea to Reality | Client's Success Story with Sapphire -...",
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
    },
    {
      id: 6,
      title: "From Vision to Wellness | Client's Success Story with Sapphire - To...",
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
    },
    {
      id: 7,
      title: 'Hear out Tim got to say about working with Team Sapphire on...',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
    },
    {
      id: 8,
      title: 'Testimonial from client who has expanded their business using...',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
    },
    {
      id: 9,
      title: 'Hear what Pravin has got to say about working with Sapphire...',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
    },
    {
      id: 10,
      title: 'Sapphire Successfully Delivered Web & Mobile App Solutions -...',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
    },
    {
      id: 11,
      title: 'Sapphire Software Solutions - Top iOS App Development Company...',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
    }
  ];

  const total = testimonials.length;

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  useEffect(() => {
    if (activeVideoUrl) return;

    const timer = setInterval(goNext, 3500);
    return () => clearInterval(timer);
  }, [goNext, activeVideoUrl]);

  const handleOpenVideo = (item) => {
    setActiveVideoTitle(item.title);
    setActiveVideoUrl(item.videoUrl);
  };

  const handleCloseVideo = () => {
    setActiveVideoUrl(null);
    setActiveVideoTitle('');
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#F5F8FE] py-20 sm:py-24 border-b border-[#E2EAF5]">

      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto px-5 mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-[#2563EB] text-xs font-bold tracking-wider uppercase mb-5">
            <Quote size={15} />
            Client Testimonials
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#172B4D] leading-tight">
            Our Story, <span className="text-[#2563EB]">Their Words</span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#64748B] leading-relaxed max-w-3xl mx-auto">
            From satisfied clients to enthusiastic users, each testimonial shares a unique perspective on the impact and value of our solution. Get inspired as you listen to authentic voices that showcase the true essence of our project's impact.
          </p>

          <div className="w-16 h-1 bg-[#2563EB] rounded-full mx-auto mt-7" />
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="w-full px-5 sm:px-8 max-w-[1440px] mx-auto mb-12">
          <div className="relative overflow-hidden w-full">

            <motion.div
              className="flex gap-6"
              animate={{
                x: `-${currentSlide * 314}px`
              }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              {testimonials.map((item, index) => (
                <motion.div
                  key={item.id}
                  onClick={() => handleOpenVideo(item)}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="w-[280px] sm:w-[290px] shrink-0 rounded-2xl overflow-hidden bg-white border border-[#E2EAF5] shadow-[0_8px_30px_rgba(23,43,77,0.06)] hover:shadow-[0_18px_40px_rgba(37,99,235,0.13)] hover:border-blue-200 cursor-pointer group flex flex-col"
                >

                  {/* Avatar Area */}
                  <div className="relative h-[180px] bg-gradient-to-br from-[#EFF6FF] via-[#DBEAFE] to-[#E8F0FE] flex items-center justify-center overflow-hidden">

                    <div className="absolute -top-12 -right-10 w-40 h-40 rounded-full border border-blue-200/70" />
                    <div className="absolute -bottom-20 -left-8 w-48 h-48 rounded-full border border-blue-200/70" />

                    <div className="absolute top-5 left-5 w-8 h-8 rounded-lg bg-white/80 flex items-center justify-center text-[#2563EB]">
                      <Quote size={16} />
                    </div>

                    <div className="relative z-10 w-24 h-24 rounded-full p-1 bg-white shadow-[0_8px_25px_rgba(37,99,235,0.18)] group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={item.avatar}
                        alt="Client testimonial"
                        loading="lazy"
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>

                    <div className="absolute bottom-4 right-5 text-[#2563EB]/30 font-bold text-xs tracking-widest">
                      CLIENT STORY
                    </div>
                  </div>

                  {/* Testimonial Content */}
                  <div className="p-5 min-h-[115px] flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-[#2563EB] mb-2 block">
                        Success Story {String(index + 1).padStart(2, '0')}
                      </span>

                      <h3 className="text-sm font-bold text-[#172B4D] group-hover:text-[#2563EB] transition-colors leading-relaxed line-clamp-2">
                        {item.title}
                      </h3>
                    </div>

                    <div className="w-11 h-11 rounded-full bg-[#2563EB] text-white shadow-lg shadow-blue-200 flex items-center justify-center shrink-0 group-hover:bg-[#1D4ED8] group-hover:scale-110 transition-all duration-300">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </div>
                  </div>

                  <div className="h-1 w-0 bg-[#2563EB] group-hover:w-full transition-all duration-500" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={goPrev}
            className="w-12 h-12 rounded-full bg-white border border-[#DCE6F2] text-[#172B4D] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] flex items-center justify-center shadow-sm transition-all duration-300"
            aria-label="Previous Testimonials"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-[#172B4D]">
              {String(currentSlide + 1).padStart(2, '0')}
            </span>
            <span className="text-sm text-[#94A3B8]">/</span>
            <span className="text-sm text-[#94A3B8]">
              {String(total).padStart(2, '0')}
            </span>
          </div>

          <button
            onClick={goNext}
            className="w-12 h-12 rounded-full bg-white border border-[#DCE6F2] text-[#172B4D] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] flex items-center justify-center shadow-sm transition-all duration-300"
            aria-label="Next Testimonials"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#172B4D]/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={handleCloseVideo}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center gap-4 px-5 py-4 bg-white border-b border-[#E2EAF5]">
                <h4 className="font-bold text-sm sm:text-base text-[#172B4D] line-clamp-1">
                  {activeVideoTitle}
                </h4>

                <button
                  onClick={handleCloseVideo}
                  className="w-9 h-9 rounded-full bg-[#F1F5F9] hover:bg-red-50 hover:text-red-500 text-[#475569] flex items-center justify-center transition-colors shrink-0"
                  aria-label="Close video"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <iframe
                  className="w-full h-full"
                  src={activeVideoUrl}
                  title={activeVideoTitle}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default OurStoryTheirWordsVideoTestimonialsSlider;
