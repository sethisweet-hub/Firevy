
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const defaultSlides = [
  {
    _id: 'hero_slide_1',
    tag: 'AI Innovation',
    titleLine1: 'Your Vision,',
    titleLine2: 'Our Technology',
    subTag: '(Limitless Possibilities)',
    bullets: [
      'Named by **Clutch** as the **Top AI (Artificial Intelligence)** Company in India and USA.',
      'Trusted by **20+ Fortune 500 Companies and a Clutch Leader.**',
      "We've been Redefining Excellence for over **Two Decades.**"
    ],
    rightBoxTitle: 'Personalized Fitness Journeys',
    rightBoxSub: 'Powered by Intelligent AI',
    primaryCtaText: "Let's Talk",
    primaryCtaLink: '/contact',
    backgroundVideoUrl: '/Best Software Development Company in USA - Sapphire Software Sol.mp4',
    backgroundImageUrl: '',
    bgType: 'video',
    isActive: true
  },
  {
    _id: 'hero_slide_2',
    tag: 'Enterprise Engineering',
    titleLine1: 'Scalable Systems,',
    titleLine2: 'Global Performance',
    subTag: '(Engineered for Growth)',
    bullets: [
      'Top 1% Senior **React, Node & Cloud Architects.**',
      '**ISO 9001:2015 & Enterprise SOC2** Ready Infrastructure.',
      '**Sub-50ms API Latency** with **99.99% Guaranteed Uptime.**'
    ],
    rightBoxTitle: 'Redefined Learning Experiences',
    rightBoxSub: 'With Intelligent AI Innovation',
    primaryCtaText: "Let's Talk",
    primaryCtaLink: '/contact',
    backgroundVideoUrl: '/Best Software Development Company in USA - Sapphire Software Sol.mp4',
    backgroundImageUrl: '',
    bgType: 'video',
    isActive: true
  },
  {
    _id: 'hero_slide_3',
    tag: 'Custom App Solutions',
    titleLine1: 'Transforming Ideas,',
    titleLine2: 'Empowering Brands',
    subTag: '(Native & Cross-Platform)',
    bullets: [
      '**500+ High-Impact** Digital Products Delivered Worldwide.',
      '**Seamless Multi-Device** Web & Mobile UX Engineering.',
      '**Agile 2-Week Sprint Delivery** with Full Transparency.'
    ],
    rightBoxTitle: 'Immersive Product Design',
    rightBoxSub: 'Crafted for Modern Enterprise',
    primaryCtaText: "Let's Talk",
    primaryCtaLink: '/contact',
    backgroundVideoUrl: '/Best Software Development Company in USA - Sapphire Software Sol.mp4',
    backgroundImageUrl: '',
    bgType: 'video',
    isActive: true
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1
    }
  }
};

const leftVariants = {
  hidden: { opacity: 0, x: -35 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: 'easeOut' }
  }
};

const rightVariants = {
  hidden: { opacity: 0, x: 45, scale: 0.96 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.8, ease: 'easeOut', delay: 0.3 }
  }
};

const bulletVariants = {
  hidden: { opacity: 0, x: -15 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: 'easeOut' }
  }
};


// Render formatted bullet points
const renderFormattedBullet = (text) => {
  if (!text) return null;

  if (typeof text === 'string' && text.includes('**')) {
    const parts = text.split(/(\*\*.*?\*\*)/g);

    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-bold text-[#172B4D]">
            {part.slice(2, -2)}
          </strong>
        );
      }

      return (
        <span key={i} className="text-[#53657D] font-normal">
          {part}
        </span>
      );
    });
  }

  if (typeof text === 'string' && text.includes('<strong>')) {
    const parts = text.split(/(<strong>.*?<\/strong>)/gi);

    return parts.map((part, i) => {
      if (
        part.toLowerCase().startsWith('<strong>') &&
        part.toLowerCase().endsWith('</strong>')
      ) {
        const content = part.replace(/<\/?strong>/gi, '');

        return (
          <strong key={i} className="font-bold text-[#172B4D]">
            {content}
          </strong>
        );
      }

      return (
        <span key={i} className="text-[#53657D] font-normal">
          {part}
        </span>
      );
    });
  }

  if (typeof text === 'string') {
    if (
      text.includes('Clutch') &&
      (text.includes('Top AI') || text.includes('Artificial Intelligence'))
    ) {
      return (
        <>
          <span className="text-[#53657D]">Named by </span>
          <strong className="font-bold text-[#172B4D]">Clutch</strong>
          <span className="text-[#53657D]"> as the </span>
          <strong className="font-bold text-[#172B4D]">
            Top AI (Artificial Intelligence)
          </strong>
          <span className="text-[#53657D]">
            {' '}Company in India and USA.
          </span>
        </>
      );
    }

    if (text.includes('20+ Fortune 500 Companies and a Clutch Leader')) {
      return (
        <>
          <span className="text-[#53657D]">Trusted by </span>
          <strong className="font-bold text-[#172B4D]">
            20+ Fortune 500 Companies and a Clutch Leader.
          </strong>
        </>
      );
    }

    if (text.includes('Two Decades')) {
      return (
        <>
          <span className="text-[#53657D]">
            We’ve been Redefining Excellence for over{' '}
          </span>
          <strong className="font-bold text-[#172B4D]">
            Two Decades.
          </strong>
        </>
      );
    }

    if (text.includes('#1 Web Development')) {
      const parts = text.split('#1 Web Development');

      return (
        <>
          <span className="text-[#53657D]">{parts[0]}</span>
          <strong className="font-bold text-[#172B4D]">
            #1 Web Development
          </strong>
          <span className="text-[#53657D]">{parts[1]}</span>
        </>
      );
    }
  }

  return <span className="text-[#53657D]">{text}</span>;
};

export const Hero = ({ data }) => {
  const slides =
    data?.slides &&
    Array.isArray(data.slides) &&
    data.slides.filter((s) => s.isActive !== false).length > 0
      ? data.slides.filter((s) => s.isActive !== false)
      : data &&
        (data.tag ||
          data.titleLine1 ||
          data.titleLine2 ||
          data.title ||
          data.bullets)
      ? [
          {
            tag: data.tag,
            titleLine1: data.titleLine1,
            titleLine2: data.titleLine2,
            title: data.title,
            subTag: data.subTag || data.subtitle,
            bullets: data.bullets,
            primaryCtaText: data.primaryCtaText,
            primaryCtaLink: data.primaryCtaLink,
            backgroundVideoUrl: data.backgroundVideoUrl,
            backgroundImageUrl: data.backgroundImageUrl,
            bgType: data.bgType,
            rightBoxTitle: data.rightBoxTitle,
            rightBoxSub: data.rightBoxSub,
            isActive: true
          }
        ]
      : defaultSlides;

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (currentSlideIndex >= slides.length) {
      setCurrentSlideIndex(0);
    }
  }, [slides.length, currentSlideIndex]);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  const currentSlide =
    slides[currentSlideIndex] || slides[0] || defaultSlides[0];

  const tag = currentSlide.tag || defaultSlides[0].tag;

  const titleLine1 =
    currentSlide.titleLine1 ||
    (currentSlide.title ? currentSlide.title : defaultSlides[0].titleLine1);

  const titleLine2 =
    currentSlide.titleLine2 ||
    (currentSlide.title ? '' : defaultSlides[0].titleLine2);

  const subTag =
    currentSlide.subTag || currentSlide.subtitle || defaultSlides[0].subTag;

  const bullets =
    Array.isArray(currentSlide.bullets) && currentSlide.bullets.length > 0
      ? currentSlide.bullets
      : defaultSlides[0].bullets;

  const primaryCtaText =
    currentSlide.primaryCtaText || defaultSlides[0].primaryCtaText;

  const primaryCtaLink =
    currentSlide.primaryCtaLink || defaultSlides[0].primaryCtaLink;

  const rightBoxTitle =
    currentSlide.rightBoxTitle || defaultSlides[0].rightBoxTitle;

  const rightBoxSub =
    currentSlide.rightBoxSub || defaultSlides[0].rightBoxSub;

  const getVideoUrl = (url) => {
    if (!url) return '';

    if (
      url.startsWith('http://') ||
      url.startsWith('https://') ||
      url.startsWith('blob:') ||
      url.startsWith('data:')
    ) {
      return url;
    }

    if (url.startsWith('/uploads/') || url.startsWith('uploads/')) {
      const backendBase =
        import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

      const cleanUrl = url.startsWith('/') ? url : `/${url}`;

      return `${backendBase.replace(/\/$/, '')}${cleanUrl}`;
    }

    return url;
  };

  const bgType =
    currentSlide.bgType ||
    (currentSlide.backgroundImageUrl ? 'image' : 'video');

  const backgroundVideoUrl =
    currentSlide.backgroundVideoUrl || defaultSlides[0].backgroundVideoUrl;

  const backgroundImageUrl = currentSlide.backgroundImageUrl || '';

  const resolvedVideoUrl = getVideoUrl(backgroundVideoUrl);

  return (
    <section
      className="relative min-h-[650px] sm:min-h-[700px] lg:min-h-[730px] flex items-center pt-36 sm:pt-40 lg:pt-44 pb-16 overflow-hidden bg-white font-sans text-left"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Light Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">

        {/* Background Image / Video */}
        {bgType === 'image' && backgroundImageUrl ? (
          <img
            key={backgroundImageUrl}
            src={backgroundImageUrl}
            alt={tag || 'Hero Banner'}
            className="absolute right-0 top-0 w-full lg:w-[55%] h-full object-cover opacity-[0.12] transition-opacity duration-700"
          />
        ) : bgType === 'video' && resolvedVideoUrl ? (
          <video
            key={resolvedVideoUrl}
            src={resolvedVideoUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute right-0 top-0 w-full lg:w-[55%] h-full object-cover opacity-[0.10]"
          />
        ) : null}

        {/* Soft White Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/65" />

        {/* Light Blue Decorative Shapes */}
        <div className="absolute -top-40 -right-32 w-[550px] h-[550px] rounded-full bg-[#E8F0FE] opacity-70 blur-3xl" />
        <div className="absolute bottom-[-180px] right-[20%] w-[400px] h-[400px] rounded-full bg-[#DBEAFE] opacity-50 blur-3xl" />

        {/* Subtle Pattern */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'radial-gradient(#2563EB 0.8px, transparent 0.8px)',
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      {/* Hero Main Content */}
      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-16">
        
<AnimatePresence mode="wait">
  <motion.div
    key={currentSlideIndex}
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    exit={{ opacity: 0, y: -15, transition: { duration: 0.25 } }}
    className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-12 w-full"
  >
    {/* Left Column */}
    <motion.div
      variants={containerVariants}
      className="max-w-3xl w-full space-y-4"
    >
      {tag && (
        <motion.div
          variants={leftVariants}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EFF6FF] border border-[#DBEAFE]"
        >
          <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
          <span className="text-[#2563EB] text-[12px] sm:text-[13px] font-bold uppercase tracking-[1.5px]">
            {tag}
          </span>
        </motion.div>
      )}

      <motion.h1
        variants={leftVariants}
        className="text-[36px] sm:text-[48px] lg:text-[60px] xl:text-[66px] font-extrabold tracking-tight leading-[1.08] font-sans"
      >
        {titleLine1 && (
          <span className="block text-[#172B4D]">
            {titleLine1}
          </span>
        )}

        {titleLine2 && (
          <span className="block text-[#2563EB] mt-1">
            {titleLine2}
          </span>
        )}
      </motion.h1>

      {subTag && (
        <motion.p
          variants={leftVariants}
          className="text-[17px] sm:text-[19px] text-[#64748B] font-medium tracking-wide pt-1"
        >
          {subTag}
        </motion.p>
      )}

      {bullets && bullets.length > 0 && (
        <motion.ul
          variants={containerVariants}
          className="space-y-3 pt-3 max-w-2xl text-[14px] sm:text-[15px] leading-relaxed"
        >
          {bullets.map((bullet, idx) => {
            if (!bullet) return null;

            return (
              <motion.li
                key={idx}
                variants={bulletVariants}
                className="flex items-start gap-3"
              >
                <span className="flex items-center justify-center shrink-0 w-5 h-5 rounded-full bg-[#E8F0FE] text-[#2563EB] text-[12px] font-bold mt-0.5">
                  ✓
                </span>

                <span className="leading-relaxed">
                  {renderFormattedBullet(bullet)}
                </span>
              </motion.li>
            );
          })}
        </motion.ul>
      )}

      {primaryCtaText && (
        <motion.div
          variants={leftVariants}
          className="pt-5"
        >
          <Link
            to={primaryCtaLink || '/contact'}
            className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-[15px] transition-all duration-300 shadow-lg shadow-blue-200/70 hover:shadow-blue-300/70 hover:-translate-y-0.5"
          >
            <span>{primaryCtaText}</span>
            <span className="text-lg">→</span>
          </Link>
        </motion.div>
      )}

      {slides.length > 1 && (
        <motion.div
          variants={leftVariants}
          className="flex items-center gap-2 pt-5 select-none"
        >
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlideIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlideIndex
                  ? 'w-9 bg-[#2563EB]'
                  : 'w-2 bg-[#CBD5E1] hover:bg-[#93C5FD]'
              }`}
              aria-label={`Go to Slide ${idx + 1}`}
            />
          ))}
        </motion.div>
      )}
    </motion.div>

    {/* Right Column */}
    {(rightBoxTitle || rightBoxSub) && (
      <motion.div
        variants={rightVariants}
        className="w-full lg:max-w-[390px] lg:mr-4"
      >
        <div className="relative overflow-hidden rounded-2xl border border-[#DBEAFE] bg-white/90 backdrop-blur-sm p-7 sm:p-9 shadow-[0_20px_60px_rgba(37,99,235,0.10)]">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#2563EB] to-[#93C5FD]" />

          <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-[#EFF6FF] blur-2xl" />

          <div className="relative z-10">
            <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] flex items-center justify-center mb-6">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-6 h-6 text-[#2563EB]"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v3M12 18v3M3 12h3m12 0h3" />
                <circle cx="12" cy="12" r="6" />
                <path d="m10 12 1.5 1.5L14.5 10" />
              </svg>
            </div>

            {rightBoxTitle && (
              <h3 className="text-[21px] sm:text-[25px] font-bold text-[#172B4D] tracking-tight leading-snug">
                {rightBoxTitle}
              </h3>
            )}

            {rightBoxSub && (
              <p className="text-[16px] sm:text-[18px] font-semibold text-[#2563EB] leading-snug mt-2">
                {rightBoxSub}
              </p>
            )}

            <div className="mt-7 w-14 h-1 rounded-full bg-[#DBEAFE]" />
          </div>
        </div>
      </motion.div>
    )}
  </motion.div>
</AnimatePresence>

      </div>
    </section>
  );
};

export default Hero;
