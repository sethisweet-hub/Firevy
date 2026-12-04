
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { getMediaUrl } from '../../utils/mediaUrl';

const defaultCards = [
  {
    metric: '23+',
    label: 'Years of Experience',
    image: '/images/first.webp'
  },
  {
    metric: '320+',
    label: '5-Star Clutch Reviews',
    image: '/images/first.webp'
  },
  {
    metric: '20+',
    label: 'Fortunes 500 Companies',
    image: '/images/third.webp'
  },
  {
    metric: '200+',
    label: 'IT Professional',
    image: '/images/awards/hdimages/client_seven.webp'
  },
  {
    metric: '95%',
    label: 'Client Retention',
    image: '/images/sixth.webp'
  },
  {
    metric: '18+',
    label: 'Industry Served',
    image: '/images/fourth.webp'
  },
  {
    metric: '2800+',
    label: 'Satisfied Clients',
    image: '/images/fifth.webp'
  },
  {
    metric: '1500+',
    label: 'Completed Projects',
    image: '/images/awards/hdimages/clienttestimonial3.webp'
  }
];

// Animated Counter
const AnimatedCounter = ({ value }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    const elem = ref.current;

    if (elem) observer.observe(elem);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !target) return;

    let startTimestamp = null;
    let animationFrame;

    const duration = 1800;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;

      const progress = Math.min(
        (timestamp - startTimestamp) / duration,
        1
      );

      const ease = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(ease * target));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrame = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [isVisible, target]);

  return (
    <span
      ref={ref}
      className="inline-block tabular-nums font-extrabold text-[#2563EB] tracking-tight leading-none"
    >
      {count}{suffix}
    </span>
  );
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: index * 0.08,
      ease: 'easeOut'
    }
  })
};

export const AboutKeyMetrics = ({ data }) => {
  const title =
    data?.title || 'Glance through our creations and presence';

  const description =
    data?.description ||
    'Firevy.Co delivers cutting-edge digital solutions that drive our clients to achieve unparalleled success.';

  const rawCards =
    data?.cards &&
    Array.isArray(data.cards) &&
    data.cards.filter((c) => c.isActive !== false).length > 0
      ? data.cards.filter((c) => c.isActive !== false)
      : defaultCards;

  const cards = rawCards.map((card, idx) => ({
    metric: card.metric || defaultCards[idx % defaultCards.length].metric,
    label: card.label || defaultCards[idx % defaultCards.length].label,
    image: card.image || defaultCards[idx % defaultCards.length].image
  }));

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-[#F5F8FE] text-[#172B4D] overflow-hidden font-sans">

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#DBEAFE] opacity-40 blur-3xl rounded-full pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#E8F0FE] opacity-60 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <span className="inline-block text-[#2563EB] text-xs font-bold uppercase tracking-[2.5px] mb-3">
            Our Achievements
          </span>

          <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold text-[#172B4D] tracking-tight leading-tight mb-4">
            {title}
          </h2>

          <p className="text-[14px] sm:text-[16px] font-normal text-[#64748B] leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>

          <div className="w-14 h-1 bg-[#2563EB] rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">

          {cards.map((card, idx) => (
            <motion.div
              key={`${card.label}-${idx}`}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{
                y: -7,
                transition: { duration: 0.25 }
              }}
              className="relative bg-white rounded-2xl border border-[#E5EDF8] p-3.5 sm:p-4 flex items-center gap-4 shadow-[0_5px_22px_rgba(23,43,77,0.04)] hover:shadow-[0_15px_35px_rgba(37,99,235,0.12)] hover:border-[#BFDBFE] transition-all duration-300 group cursor-default"
            >

              {/* Blue Accent */}
              <div className="absolute top-0 left-5 right-5 h-[3px] bg-[#DBEAFE] group-hover:bg-[#2563EB] transition-colors duration-300 rounded-b-full" />

              {/* Thumbnail Image */}
              <div className="w-[76px] h-[82px] sm:w-[84px] sm:h-[90px] rounded-xl overflow-hidden shrink-0 bg-[#EFF6FF] flex items-center justify-center">
                <img
                  src={getMediaUrl(card.image)}
                  alt={card.label}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/first.webp';
                  }}
                />
              </div>

              {/* Metric and Label */}
              <div className="flex flex-col justify-center min-w-0 pr-1 text-left">

                <div className="text-[27px] sm:text-[30px] mb-2 leading-none">
                  <AnimatedCounter value={card.metric} />
                </div>

                <div className="text-[12.5px] sm:text-[13px] font-semibold text-[#64748B] leading-snug group-hover:text-[#172B4D] transition-colors duration-300">
                  {card.label}
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default AboutKeyMetrics;
