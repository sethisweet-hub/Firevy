
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowUp } from 'lucide-react';
import { homePageService } from '../../services/homePageService';
import { initialHomePageData } from '../../constants/initialHomePageData';

const footerLinksData = {
  company: {
    title: 'Company',
    links: [
      { name: 'About Firevy.Co', path: '/about' },
      { name: 'Our Team', path: '/company/our-team' },
      { name: 'Events & Activities', path: '/company/events-activities' },
      { name: 'Careers (Jobs)', path: '/careers' },
      { name: 'Contact-Us', path: '/contact' },
      { name: 'Portfolio', path: '/portfolio' },
      { name: 'Awards & Recognition', path: '/company/awards-recognition' },
      { name: 'Why Choose Us', path: '/company/why-choose-us' }
    ]
  },
  services: {
    title: 'Services',
    links: [
      { name: 'Mobile App Development', path: '/services/mobile-app-development' },
      { name: 'Software Development', path: '/services/software-development-service' },
      { name: 'Web Development', path: '/services/web-development' },
      { name: 'Progressive Web App Development', path: '/services/progressive-web-app' },
      { name: 'IT Outsourcing Services', path: '/services' },
      { name: 'Blockchain Development', path: '/services/blockchain' },
      { name: 'Full Stack Development Services', path: '/services/custom-software-development' },
      { name: 'Next Js Development', path: '/services/next-js-development' }
    ]
  },
  technology: {
    title: 'Technology',
    links: [
      { name: '.NET Development', path: '/services/net' },
      { name: 'PHP Development', path: '/services/php' },
      { name: 'Android Development', path: '/services/android' },
      { name: 'iOS Development', path: '/services/ios' },
      { name: 'Flutter Development', path: '/services/flutter' },
      { name: 'Angular Development', path: '/services/angular' },
      { name: 'React Development', path: '/services/react' },
      { name: 'NodeJS Development', path: '/services/nodejs' }
    ]
  },
  hireDevelopers: {
    title: 'Hire Developers',
    links: [
      { name: 'Hire Mobile App Developers', path: '/services/mobile-app-development' },
      { name: 'Hire Dedicated Developers', path: '/services/hire-dedicated-developers' },
      { name: 'Hire Software Developers', path: '/services/hire-software-developers' },
      { name: 'Hire AI Developers', path: '/services/artificial-intelligence-development' },
      { name: 'Hire Flutter App Developers', path: '/services/hire-flutter-developers' },
      { name: 'Hire Full Stack Developer', path: '/services/full-stack' },
      { name: 'Hire Android App Developers', path: '/services/android' },
      { name: 'Hire React Js Developers', path: '/services/hire-react-developers' }
    ]
  },
  aiServices: {
    title: 'AI Services',
    links: [
      { name: 'AI Development Service', path: '/services/artificial-intelligence-development' },
      { name: 'AI Copilot Development', path: '/services/ai-copilot-development' },
      { name: 'Ethical AI Development', path: '/services/ethical-ai-development' },
      { name: 'AI Prompt Engineering', path: '/services/ai-prompt-engineering' },
      { name: 'Adaptive AI Development', path: '/services/adaptive-ai-development' },
      { name: 'Generative AI Development', path: '/services/generative-ai-development' },
      { name: 'AI in Business Intelligence Development', path: '/services/ai-in-business-intelligence' },
      { name: 'AI in Marketing', path: '/services/ai-in-marketing' }
    ]
  },
  solutions: {
    title: 'Solutions',
    links: [
      { name: 'Taxi Booking App', path: '/services/taxi-booking-app-development' },
      { name: 'Covid Tracker App', path: '/services/covid-tracker-app-development' },
      { name: 'E-Commerce App', path: '/services/ecommerce-mobile-app-development' },
      { name: 'Product Finder App', path: '/services/product-finder-app-development' },
      { name: 'Eyelash Booking App', path: '/services/eyelash-appointment-booking-app' },
      { name: 'Language Learning App', path: '/services/language-learning-app' },
      { name: 'Barber Shop Booking App', path: '/services/barber-app-development' },
      { name: 'On Demand App Development', path: '/services/on-demand-app-development' }
    ]
  }
};

const awards = [
  { name: 'GESIA IT Association', img: '/images/gesia.png' },
  { name: 'ISO 27001:2013 Certified Company', img: '/images/iso_footer.png' },
  { name: 'Gujarat Chamber of Commerce & Industry', img: '/images/gcci.png' },
  { name: 'GoodFirms Top Mobile App Development Company', img: '/images/awards/top_mobile_app_goodfirm.svg' },
  { name: 'GoodFirms Top Web Development Company', img: '/images/awards/top_web_dev_goodfirm.svg' },
  { name: 'SoftwareWorld Top Rated App Development Companies', img: '/images/software_world_footer.png' },
  { name: 'Clutch Top Company Development India', img: '/images/clutchfooter.png' },
  { name: 'The Manifest Most Reviewed Software Developers', img: '/images/awards/top_the_manifest_software_developers_2022_award.png' },
  { name: 'The Manifest Most Reviewed iPhone App Development Company', img: '/images/awards/top_the_manifest_iphone_app_development_company_2022_award.webp' },
  { name: 'The Manifest Most Reviewed E-Commerce Developers', img: '/images/awards/top_the_manifest_e-commerce_developers_2022_award.png' },
  { name: 'The Manifest Most Reviewed Blockchain Company', img: '/images/awards/top_the_manifest_blockchain_company_2022_award.png' },
  { name: 'The Manifest Most Reviewed App Development Company', img: '/images/awards/top_the_manifest_app_development_company_2022_award.webp' },
  { name: 'The Manifest Most Reviewed Design Company', img: '/images/awards/top_the_manifest_design_company_2022_award.png' },
  { name: 'The Manifest Most Reviewed Web Developers', img: '/images/awards/top_the_manifest_web_developers_2022_award.png' }
];

const defaultOffices = [
  { id: '1', country: 'India(HQ)', address: '2nd Floor , Opp. Vishal Nagar Society , Katargam, Surat - 395004' },
  { id: '2', country: 'Germany', address: 'walter meckauer str 11, 90478 nurenberg' },
  { id: '3', country: 'UAE', address: '1st Floor 105, Ahli Residence Near by Al Shaab Colony HOR AL ANZ , Dubai' },
  { id: '4', country: 'Australia', address: 'U 2B 305 Harborne Street, Glendalough 6016 WA' },
  { id: '5', country: 'UK', address: '42 Audley Avenue, Gillingham, ME73AY United Kingdom' },
  { id: '6', country: 'Canada', address: '111 Tarawood lane NE, unit#403 Calgary AB, T3J 0G8' }
];

const socialLinks = [
  { name: 'Facebook', key: 'facebook', fallback: 'https://facebook.com', path: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
  { name: 'X', key: 'twitter', fallback: 'https://twitter.com', path: 'M4 4l6.5 8.5L4 20h2l5.5-6.5L16 20h4l-7-9 6-7h-2l-5 6L8 4z' },
  { name: 'LinkedIn', key: 'linkedin', fallback: 'https://linkedin.com', path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z' },
  { name: 'Instagram', key: 'instagram', fallback: 'https://instagram.com', path: 'M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm-4 11a3 3 0 110-6 3 3 0 010 6z' },
  { name: 'YouTube', key: 'youtube', fallback: 'https://youtube.com', path: 'M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z' }
];

const officeAssets = [
  { flag: '/images/india_office.svg', sketch: '/images/india_iamge.png' },
  { flag: '/images/germany_office.svg', sketch: '/images/ukimage.png' },
  { flag: '/images/uae_office.svg', sketch: '/images/uae_image.png' },
  { flag: '/images/aus_office.svg', sketch: '/images/ausimage.png' },
  { flag: '/images/uk_office.svg', sketch: '/images/ukimage.png' },
  { flag: '/images/canada_office.svg', sketch: '/images/canadaimage.png' }
];

const RatingCard = ({ image, alt, value }) => (
  <div className="bg-white rounded-xl px-2 py-3 border border-[#E2EAF5] shadow-sm flex items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
    <img src="/images/left-leaf.svg" alt="" className="h-8 sm:h-10 w-auto opacity-70" />
    <div className="flex flex-col items-center text-center min-w-0">
      <img src={image} alt={alt} className="h-5 sm:h-6 w-auto object-contain mb-1" />
      <span className="text-[9px] sm:text-[10px] font-black text-[#263B59] whitespace-nowrap">
        {value}
      </span>
    </div>
    <img src="/images/right-leaf.svg" alt="" className="h-8 sm:h-10 w-auto opacity-70" />
  </div>
);

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [footerConfig, setFooterConfig] = useState(initialHomePageData.sections.footerSection);

  useEffect(() => {
    let isMounted = true;

    const fetchFooterData = async () => {
      try {
        const res = await homePageService.getHomePageData();

        if (isMounted && res?.sections?.footerSection) {
          setFooterConfig(res.sections.footerSection);
        }
      } catch {
        // Keep default footer data.
      }
    };

    fetchFooterData();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const salesEmail = footerConfig?.salesContact?.email || 'contact@firevy.co';
  const careerEmail = footerConfig?.careerContact?.email || 'careers@firevy.co';

  const rawPhoneIndia = footerConfig?.salesContact?.phoneIndia;
  const phoneIndia = rawPhoneIndia && !rawPhoneIndia.includes('942-970-9662')
    ? rawPhoneIndia
    : 'IN: +91 7069370629';

  const phoneUS = footerConfig?.salesContact?.phoneUS || 'US: +1-754-258-7670';

  const rawOffices = footerConfig?.offices?.length
    ? footerConfig.offices
    : defaultOffices;

  const offices = rawOffices.map((office, idx) => {
    const countryLower = (office.country || '').toLowerCase();

    if (
      idx === 1 ||
      office.id === 'office_us' ||
      countryLower === 'usa' ||
      countryLower.includes('united states')
    ) {
      return {
        id: office.id === 'office_us' ? 'office_de' : office.id || '2',
        country: 'Germany',
        address: 'walter meckauer str 11, 90478 nurenberg'
      };
    }

    return office;
  });

  const getOfficeAddress = (office, idx) => {
    const raw = office.address || '';
    const country = (office.country || '').toLowerCase();

    if (country.includes('germany') || country.includes('germeny') || idx === 1) {
      return 'walter meckauer str 11, 90478 nurenberg';
    }

    if (raw.includes('Ganesh Meridian') || ((country.includes('india') || idx === 0) && !raw.includes('Surat'))) {
      return '2nd Floor , Opp. Vishal Nagar Society , Katargam, Surat - 395004';
    }

    if (
      raw.includes('Ghoroob') ||
      raw.includes('Mirdif') ||
      ((country.includes('uae') || country.includes('dubai') || idx === 2) && !raw.includes('Ahli Residence'))
    ) {
      return '1st Floor 105, Ahli Residence Near by Al Shaab Colony HOR AL ANZ , Dubai';
    }

    return raw;
  };

  const getOfficeAsset = (office, idx) => {
    const country = (office.country || '').toLowerCase();

    if (country.includes('germany') || country.includes('germeny') || idx === 1) return officeAssets[1];
    if (country.includes('india') || idx === 0) return officeAssets[0];
    if (country.includes('uae') || country.includes('emirates') || country.includes('dubai') || idx === 2) return officeAssets[2];
    if (country.includes('aus') || idx === 3) return officeAssets[3];
    if (country.includes('uk') || country.includes('kingdom') || idx === 4) return officeAssets[4];
    if (country.includes('canada') || idx === 5) return officeAssets[5];

    return {
      flag: office.flag || officeAssets[0].flag,
      sketch: officeAssets[0].sketch
    };
  };

  return (
    <footer className="relative w-full overflow-hidden bg-white text-[#263B59] font-sans border-t border-[#E2EAF5]">

      {/* FOOTER LINKS */}
      <div className="w-full px-3 sm:px-6 lg:px-8 xl:px-10 pt-10 space-y-6">

        <div className="rounded-2xl border border-[#E2EAF5] bg-white p-6 sm:p-8 xl:p-10 shadow-[0_8px_30px_rgba(30,64,120,0.05)]">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-7 sm:gap-8 text-left">
            {Object.entries(footerLinksData).map(([key, col]) => (
              <div key={key} className="space-y-4">
                <h4 className="text-[16px] sm:text-[17px] font-extrabold text-[#2563EB] tracking-tight">
                  {col.title}
                </h4>

                <div className="w-8 h-[2px] bg-[#BFDBFE] rounded-full" />

                <ul className="space-y-3 text-[12.5px] sm:text-[13px] text-[#53647B]">
                  {col.links.map((link, idx) => (
                    <li key={idx}>
                      <Link
                        to={link.path}
                        className="flex items-start gap-2 group hover:text-[#2563EB] transition-colors duration-200"
                      >
                        <span className="text-[#60A5FA] mt-0.5 text-xs group-hover:translate-x-1 transition-transform">
                          →
                        </span>
                        <span className="leading-snug">{link.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* AWARDS */}
        <div className="rounded-2xl border border-[#E2EAF5] bg-gradient-to-r from-[#F8FAFF] to-white p-5 sm:p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <p className="text-[10px] font-bold tracking-[2px] uppercase text-[#2563EB] mb-1">
                Recognition
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#263B59]">
                Awards & Recognition
              </h3>
            </div>
            <p className="text-xs text-[#8492A6]">
              Recognized for quality and excellence
            </p>
          </div>

          <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto pb-2 scrollbar-none">
            {awards.map((badge, idx) => (
              <div
                key={idx}
                title={badge.name}
                className="shrink-0 h-[75px] sm:h-[85px] min-w-[90px] flex items-center justify-center rounded-xl bg-white border border-[#E8EEF7] px-3 py-2 hover:border-[#BFDBFE] hover:shadow-md transition-all duration-300"
              >
                <img
                  src={badge.img}
                  alt={badge.name}
                  className="h-12 sm:h-14 w-auto max-w-[100px] object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LOWER FOOTER */}
      <div className="mt-9 bg-[#F5F8FD] border-t border-[#E2EAF5] pt-10 pb-6">
        <div className="w-full px-3 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">

            {/* BRAND AND CONTACT */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <Link to="/" className="inline-flex items-center">
                <img
                  src="/firevy_logo_dark.png"
                  alt="firevy.co"
                  className="h-11 sm:h-12 w-auto max-w-[220px] object-contain"
                />
              </Link>

              <p className="text-sm text-[#718096] leading-relaxed max-w-md">
                Turning ideas into powerful digital experiences through technology, creativity and innovation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* SALES */}
                <div className="bg-white rounded-2xl p-5 border border-[#E2EAF5] shadow-sm hover:shadow-md hover:border-[#BFDBFE] transition-all duration-300 min-h-[150px] flex flex-col justify-between">
                  <h4 className="text-[15px] font-extrabold text-[#263B59]">
                    {footerConfig?.salesContact?.title || 'Contact For Sales'}
                  </h4>

                  <div className="space-y-3 text-[12.5px] text-[#53647B] mt-4">
                    <a
                      href={`mailto:${salesEmail}`}
                      className="flex items-center gap-2 hover:text-[#2563EB] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                      <span className="truncate">{salesEmail}</span>
                    </a>

                    <a
                      href={`tel:${phoneIndia.replace(/[^0-9+]/g, '')}`}
                      className="flex items-center gap-2 hover:text-[#2563EB] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                      <span className="font-semibold">{phoneIndia}</span>
                    </a>

                    {phoneUS && (
                      <a
                        href={`tel:${phoneUS.replace(/[^0-9+]/g, '')}`}
                        className="flex items-center gap-2 hover:text-[#2563EB] transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                        <span className="font-semibold">{phoneUS}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* CAREER */}
                <div className="bg-white rounded-2xl p-5 border border-[#E2EAF5] shadow-sm hover:shadow-md hover:border-[#BFDBFE] transition-all duration-300 min-h-[150px] flex flex-col justify-between">
                  <h4 className="text-[15px] font-extrabold text-[#263B59]">
                    {footerConfig?.careerContact?.title || 'Contact for Career (Jobs)'}
                  </h4>

                  <div className="space-y-3 text-[12.5px] text-[#53647B] mt-4">
                    <a
                      href={`mailto:${careerEmail}`}
                      className="flex items-center gap-2 hover:text-[#2563EB] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                      <span className="truncate">{careerEmail}</span>
                    </a>

                    <a
                      href="tel:+917069370623"
                      className="flex items-center gap-2 hover:text-[#2563EB] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                      <span className="font-semibold">
                        {footerConfig?.careerContact?.phone1 || '+91 7069370623'}
                      </span>
                    </a>

                    <a
                      href="tel:+917069370627"
                      className="flex items-center gap-2 hover:text-[#2563EB] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                      <span className="font-semibold">
                        {footerConfig?.careerContact?.phone2 || '+91 7069370627'}
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              {/* RATINGS */}
              <div className="grid grid-cols-3 gap-2.5">
                <RatingCard
                  image="/images/google.webp"
                  alt="Google"
                  value={footerConfig?.ratings?.googleReviews || '900+ REVIEWS'}
                />
                <RatingCard
                  image="/images/clutch.webp"
                  alt="Clutch"
                  value={footerConfig?.ratings?.clutchReviews || '320+ REVIEWS'}
                />
                <RatingCard
                  image="/images/goodfirms.webp"
                  alt="GoodFirms"
                  value={footerConfig?.ratings?.goodFirmsReviews || '200+ REVIEWS'}
                />
              </div>

              {/* COMPLIANCE AND SOCIAL */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap items-center gap-2 text-[8px] font-bold">
                  <span className="px-2 py-1 rounded bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE]">W3C XHTML 1.0</span>
                  <span className="px-2 py-1 rounded bg-[#E0F2FE] text-[#075985] border border-[#BAE6FD]">DMCA PROTECTED</span>
                  <span className="px-2 py-1 rounded bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">COPYSCAPE</span>
                  <span className="px-2 py-1 rounded bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE]">W3C CSS</span>
                </div>

                <div className="flex items-center gap-2">
                  {socialLinks.map((item) => (
                    <a
                      key={item.key}
                      href={footerConfig?.socialLinks?.[item.key] || item.fallback}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.name}
                      className="w-9 h-9 rounded-full bg-white border border-[#DCE7F5] text-[#2563EB] flex items-center justify-center hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] hover:-translate-y-1 transition-all duration-200"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                        <path d={item.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* OFFICES */}
            <div className="lg:col-span-7">
              <div className="mb-5">
                <p className="text-[10px] font-bold tracking-[2px] uppercase text-[#2563EB] mb-1">
                  Find Us
                </p>
                <h3 className="text-xl font-extrabold text-[#263B59]">
                  Our Global Offices
                </h3>
                <p className="text-xs text-[#8492A6] mt-1">
                  Connecting with businesses across the world
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {offices.map((office, idx) => {
                  const assets = getOfficeAsset(office, idx);

                  return (
                    <div
                      key={office.id || idx}
                      className="bg-white rounded-2xl p-5 border border-[#E2EAF5] shadow-sm flex flex-col justify-between min-h-[180px] relative overflow-hidden group hover:-translate-y-1 hover:border-[#BFDBFE] hover:shadow-lg transition-all duration-300"
                    >
                      <div className="relative z-10">
                        <div className="flex items-center gap-2.5 mb-3">
                          <img
                            src={assets.flag}
                            alt={office.country}
                            className="w-6 h-5 object-contain rounded"
                          />
                          <h4 className="font-extrabold text-[#263B59] text-[15px]">
                            {office.country}
                          </h4>
                        </div>

                        <p className="text-[#64748B] leading-relaxed text-[12px] pr-10">
                          {getOfficeAddress(office, idx)}
                        </p>
                      </div>

                      <div className="absolute right-2 bottom-1 opacity-30 group-hover:opacity-60 group-hover:scale-105 transition-all duration-300 pointer-events-none">
                        <img
                          src={assets.sketch}
                          alt=""
                          className="h-20 w-auto max-w-[90px] object-contain"
                        />
                      </div>

                      <div className="absolute left-0 bottom-0 w-full h-[3px] bg-gradient-to-r from-[#2563EB] to-[#93C5FD] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="bg-[#172B4D] text-white py-4 px-4 sm:px-8 xl:px-10">
        <div className="w-full flex flex-col-reverse sm:flex-row items-center justify-between gap-3 text-[12px] sm:text-[13px]">
          <p className="text-[#D5E2F5] text-center sm:text-left">
            {footerConfig?.copyrightText || `© ${currentYear} Firevy.Co. All rights reserved.`}
          </p>

          <div className="flex items-center gap-4 text-[#D5E2F5]">
            <Link
              to={footerConfig?.privacyPolicyLink || '/privacy-policy'}
              className="hover:text-white transition-colors"
            >
              {footerConfig?.privacyPolicyText || 'Privacy Policy'}
            </Link>

            <span className="text-[#647DA3]">|</span>

            <Link
              to={footerConfig?.termsOfUseLink || '/terms'}
              className="hover:text-white transition-colors"
            >
              {footerConfig?.termsOfUseText || 'Terms of Use'}
            </Link>
          </div>
        </div>
      </div>

      {/* SCROLL TO TOP */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_8px_25px_rgba(37,99,235,0.3)] flex items-center justify-center transition-all duration-300 hover:-translate-y-1 active:scale-95"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
