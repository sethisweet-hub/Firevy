
import React, { useState, useEffect } from 'react';
import { getMediaUrl } from '../../utils/mediaUrl';
import { homePageService } from '../../services/homePageService';

const defaultBrandLogos = [
  { name: 'TDSG', color: 'text-red-600', symbol: '➕', image: '/images/logo_tdsg.png', isActive: true },
  { name: 'ASTRAL PIPES', color: 'text-blue-600', symbol: '💧', image: '/images/logo_astral.png', isActive: true },
  { name: 'CLP INDIA', color: 'text-yellow-600', symbol: '⚡', image: '/images/logo_clp_india.svg', isActive: true },
  { name: 'adani', color: 'text-blue-600', symbol: '🌱', image: '/images/logo_adani.svg', isActive: true },
  { name: 'TOYOTA', color: 'text-red-600', symbol: '🚗', image: '/images/toyota_logo.webp', isActive: true },
  { name: 'Almarai', color: 'text-blue-600', symbol: '🥛', image: '/images/almarai_corporate_logo.png', isActive: true },
  { name: 'ORIENT CEMENT', color: 'text-emerald-600', symbol: '🏗️', image: '/images/orient_logo.svg', isActive: true },
  { name: 'AMERICAN EXPRESS', color: 'text-blue-700', symbol: '💳', image: '/images/logo_american_express.svg', isActive: true },
  { name: 'Alembic', color: 'text-blue-600', symbol: '🧪', image: '/images/alembic_logo.svg', isActive: true },
  { name: 'LafargeHolcim', color: 'text-slate-800', symbol: '🏢', image: '/images/logo_lafargeHolcim.svg', isActive: true },
  { name: 'Cummins', color: 'text-red-600', symbol: '⚙️', image: '/images/ncummins.png', isActive: true },
  { name: "L'ORÉAL", color: 'text-slate-900', symbol: '✨', image: '/images/logo_loreal.png', isActive: true },
  { name: 'LARSEN & TOUBRO', color: 'text-blue-900', symbol: '⚙️', image: '/images/logo_larsen_toubro.svg', isActive: true }
];

export const TrustMarquee = ({ data }) => {
  const [dynamicLogos, setDynamicLogos] = useState(data?.logos || null);

  useEffect(() => {
    if (data?.logos && Array.isArray(data.logos) && data.logos.length > 0) {
      setDynamicLogos(data.logos);
      return;
    }

    let isMounted = true;

    homePageService.getHomePageData()
      .then((res) => {
        if (isMounted && res?.sections?.trustMarquee?.logos) {
          setDynamicLogos(res.sections.trustMarquee.logos);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, [data]);

  const rawLogos = dynamicLogos || data?.logos;

  const hasImageLogos =
    Array.isArray(rawLogos) &&
    rawLogos.some((l) => l.image && l.isActive !== false);

  const activeLogos = hasImageLogos
    ? rawLogos.filter((l) => l.isActive !== false)
    : defaultBrandLogos;

  const brandLogos =
    activeLogos.length > 0 ? activeLogos : defaultBrandLogos;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFD] to-white border-y border-[#E6EDF7] py-12 sm:py-14 font-sans">

      {/* Section Heading */}
      <div className="text-center mb-9 sm:mb-11 px-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE8FA] bg-white px-4 py-2 mb-4 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[2.5px] text-[#2563EB]">
            Our Trusted Partners
          </p>
        </div>

        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#172B4D] tracking-tight">
          Trusted by Businesses <span className="text-[#2563EB]">Worldwide</span>
        </h2>

        <p className="text-sm sm:text-base text-[#718096] mt-3">
          Building lasting partnerships through technology and innovation.
        </p>
      </div>

      {/* Infinite Auto-Scrolling Marquee */}
      <div className="relative w-full overflow-hidden group">

        {/* Left Fade */}
        <div className="absolute left-0 top-0 bottom-0 w-14 sm:w-28 bg-gradient-to-r from-[#F8FAFD] via-[#F8FAFD]/90 to-transparent z-10 pointer-events-none" />

        {/* Right Fade */}
        <div className="absolute right-0 top-0 bottom-0 w-14 sm:w-28 bg-gradient-to-l from-white via-white/90 to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] items-center">

          {[...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos].map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              className="group/logo flex items-center justify-center mx-3 sm:mx-5 shrink-0 w-[145px] sm:w-[185px] h-[82px] sm:h-[100px] rounded-2xl border border-[#E8EEF7] bg-white shadow-[0_4px_18px_rgba(30,64,120,0.04)] hover:border-[#BBD4FF] hover:shadow-[0_12px_28px_rgba(37,99,235,0.10)] hover:-translate-y-1 transition-all duration-300"
            >
              {logo.image ? (
                <img
                  src={getMediaUrl(logo.image)}
                  alt={logo.name || 'Brand Logo'}
                  className="h-8 sm:h-11 w-auto max-w-[115px] sm:max-w-[145px] object-contain transition-transform duration-300 group-hover/logo:scale-110"
                  onError={(e) => {
                    e.target.style.display = 'none';

                    if (e.target.nextElementSibling) {
                      e.target.nextElementSibling.classList.remove('hidden');
                    }
                  }}
                />
              ) : null}

              <span
                className={`${logo.image ? 'hidden' : 'inline-block'} text-xs sm:text-sm font-bold tracking-wider ${logo.color || 'text-[#172B4D]'} uppercase`}
              >
                {logo.name}
              </span>
            </div>
          ))}

        </div>
      </div>

      {/* Bottom Accent */}
      <div className="flex justify-center mt-9">
        <div className="flex items-center gap-2">
          <span className="w-8 h-[3px] rounded-full bg-[#BFDBFE]" />
          <span className="w-3 h-[3px] rounded-full bg-[#2563EB]" />
          <span className="w-8 h-[3px] rounded-full bg-[#BFDBFE]" />
        </div>
      </div>

    </section>
  );
};

export default TrustMarquee;
