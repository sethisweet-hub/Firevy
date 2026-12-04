
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '../common/Container';
import {
  Check,
  DollarSign,
  Clock3,
  Users,
  Layers,
  ArrowRight,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

const defaultModels = [
  {
    id: 1,
    title: 'Fixed Price',
    desc: "If you represent a company with a project that needs dedicated attention, ask about dedicated teams. It's a pay-as-you-go monthly rolling contract.",
    features: [
      'Optimal flexibility',
      'Agile team',
      'Small projects',
      'Complete control over budget'
    ],
    icon: <DollarSign size={25} strokeWidth={1.7} />
  },
  {
    id: 2,
    title: 'Time Material',
    desc: "If you are represent a company with undefined projects and need ongoing work, ask about hourly. It's a pay-as-you-go hour-wise rolling contract.",
    features: [
      'No hidden costs',
      'Working based hours',
      'Monthly billing',
      'Pay only for measurable work'
    ],
    icon: <Clock3 size={25} strokeWidth={1.7} />
  },
  {
    id: 3,
    title: 'Dedicated Team',
    desc: "If you represent a company with a project that needs dedicated attention, ask about dedicated teams. It's a pay-as-you-go monthly rolling contract.",
    features: [
      'No hidden costs',
      '160 hours of assured work',
      'Monthly billing',
      'Pay only for measurable work'
    ],
    icon: <Users size={25} strokeWidth={1.7} />
  },
  {
    id: 4,
    title: 'Buckets Approach',
    desc: 'A lot of businesses typically select our bucket approach which allow them for payment convenience once the project is finished and things are in place.',
    features: [
      'Direct Resource Monitoring',
      'Less Risk',
      'Less budget',
      'Pay only for measurable work'
    ],
    icon: <Layers size={25} strokeWidth={1.7} />
  }
];

export const EngagementModelsSection = ({
  data,
  variant = 'light',
  isLight = true
}) => {
  const [activeCard, setActiveCard] = useState(null);

  const isLightMode =
    isLight ||
    variant === 'light' ||
    data?.isLight === true ||
    data?.variant === 'light';

  const title =
    data?.title ||
    'Business Friendly Hiring Models : Building Greater Futures Through Innovation';

  const description =
    data?.description ||
    'We offer three different types of hiring models that are designed to suit your diverse needs and budget. Take a look at our hiring models:';

  const buttonText = data?.buttonText || 'Get In Touch';
  const buttonLink = data?.buttonLink || '/contact';

  const rawModels =
    data?.models &&
    Array.isArray(data.models) &&
    data.models.filter((model) => model.isActive !== false).length > 0
      ? data.models.filter((model) => model.isActive !== false)
      : defaultModels;

  const models = rawModels.map((model, idx) => ({
    ...model,
    icon: model.icon || defaultModels[idx % defaultModels.length].icon,
    features:
      model.features || defaultModels[idx % defaultModels.length].features
  }));

  const handleHireClick = (event) => {
    event.preventDefault();

    const quoteForm = document.getElementById('quote-form');

    if (quoteForm) {
      quoteForm.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    } else {
      window.location.href = buttonLink;
    }
  };

  return (
    <section
      className={`relative py-16 sm:py-20 lg:py-24 overflow-hidden font-sans border-b ${
        isLightMode
          ? 'bg-[#F7F9FC] text-slate-900 border-slate-200'
          : 'bg-[#102D43] text-white border-slate-700'
      }`}
    >
      <Container>

        {/* SECTION HEADING */}
        <div className="max-w-4xl mx-auto text-center mb-12 lg:mb-16">

          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[10px] sm:text-[11px] font-bold tracking-[2px] uppercase mb-5 ${
              isLightMode
                ? 'bg-white border-slate-200 text-[#075985]'
                : 'bg-white/10 border-white/15 text-slate-200'
            }`}
          >
            <Sparkles size={14} />
            Flexible Engagement
          </div>

          <h2
            className={`text-[27px] sm:text-[34px] lg:text-[40px] font-extrabold tracking-tight leading-tight ${
              isLightMode ? 'text-[#172B45]' : 'text-white'
            }`}
          >
            {title}
          </h2>

          <p
            className={`mt-5 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto ${
              isLightMode ? 'text-slate-600' : 'text-slate-300'
            }`}
          >
            {description}
          </p>

          <div className="w-12 h-[3px] bg-[#075985] rounded-full mx-auto mt-7" />
        </div>

        {/* INTERACTIVE FOUR CARD LAYOUT */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 max-w-7xl mx-auto items-stretch">

          {models.map((model, idx) => {
            const isActive = activeCard === idx;

            return (
              <article
                key={model.id || idx}
                onMouseEnter={() => setActiveCard(idx)}
                onMouseLeave={() => setActiveCard(null)}
                onFocus={() => setActiveCard(idx)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setActiveCard(null);
                  }
                }}
                className={`group relative min-h-[440px] flex flex-col overflow-hidden rounded-2xl border transition-all duration-500 ${
                  isLightMode
                    ? 'bg-white border-slate-200 shadow-[0_5px_20px_rgba(15,35,60,0.05)] hover:border-[#8BB4CC] hover:shadow-[0_20px_45px_rgba(15,35,60,0.13)]'
                    : 'bg-[#173A53] border-white/10 hover:border-white/30'
                }`}
              >

                {/* TOP BLUE ACCENT */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-[#075985] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* BACKGROUND NUMBER */}
                <div
                  className={`absolute top-3 right-5 text-[90px] leading-none font-black tracking-tighter pointer-events-none select-none transition-all duration-500 ${
                    isLightMode
                      ? 'text-slate-100 group-hover:text-[#EAF3F8]'
                      : 'text-white/[0.04]'
                  }`}
                >
                  0{idx + 1}
                </div>

                {/* MAIN CARD CONTENT */}
                <div className="relative z-10 flex-1 p-6 sm:p-7 pb-5">

                  {/* ICON */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                      isLightMode
                        ? 'bg-[#F0F5F9] border-slate-200 text-[#075985] group-hover:bg-[#075985] group-hover:text-white group-hover:border-[#075985]'
                        : 'bg-white/10 border-white/10 text-white'
                    }`}
                  >
                    {model.icon}
                  </div>

                  {/* MODEL NUMBER */}
                  <div className="mt-7 flex items-center gap-2">
                    <span className="w-5 h-px bg-[#075985]" />
                    <span className="text-[10px] font-bold tracking-[2px] uppercase text-[#075985]">
                      Engagement Model 0{idx + 1}
                    </span>
                  </div>

                  {/* TITLE */}
                  <h3
                    className={`mt-3 text-xl sm:text-[21px] font-extrabold tracking-tight leading-snug transition-colors duration-300 ${
                      isLightMode
                        ? 'text-[#172B45] group-hover:text-[#075985]'
                        : 'text-white'
                    }`}
                  >
                    {model.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p
                    className={`mt-4 text-[13px] leading-[1.85] ${
                      isLightMode ? 'text-slate-600' : 'text-slate-300'
                    }`}
                  >
                    {model.description || model.desc}
                  </p>

                </div>

                {/* DESKTOP HOVER PROMPT */}
                <div
                  className={`hidden lg:flex relative z-10 items-center justify-between mx-6 sm:mx-7 py-5 border-t transition-all duration-300 ${
                    isLightMode ? 'border-slate-100' : 'border-white/10'
                  }`}
                >
                  <span
                    className={`text-xs font-bold transition-colors ${
                      isLightMode
                        ? 'text-slate-500 group-hover:text-[#075985]'
                        : 'text-slate-300'
                    }`}
                  >
                    Explore Benefits
                  </span>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isLightMode
                        ? 'bg-[#F1F5F9] text-[#075985] group-hover:bg-[#075985] group-hover:text-white'
                        : 'bg-white/10 text-white'
                    }`}
                  >
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-0.5 transition-transform"
                    />
                  </div>
                </div>

                {/* DESKTOP HOVER REVEAL PANEL */}
                <div
                  className={`hidden lg:block absolute inset-x-0 bottom-0 z-20 p-6 sm:p-7 bg-white border-t border-[#DCE8F0] shadow-[0_-10px_30px_rgba(15,35,60,0.06)] transition-all duration-500 ease-out ${
                    isActive
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-full opacity-0'
                  }`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <h4 className="text-xs font-extrabold tracking-wider uppercase text-[#075985]">
                      Key Benefits
                    </h4>

                    <span className="text-[10px] font-bold text-slate-400">
                      0{idx + 1} / 04
                    </span>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {model.features &&
                      model.features.map((feature, featureIdx) => (
                        <li
                          key={featureIdx}
                          className="flex items-start gap-2.5"
                        >
                          <Check
                            size={15}
                            strokeWidth={2.5}
                            className="text-[#075985] shrink-0 mt-0.5"
                          />

                          <span className="text-xs font-semibold text-slate-700 leading-snug">
                            {feature}
                          </span>
                        </li>
                      ))}
                  </ul>

                  <a
                    href="#quote-form"
                    onClick={handleHireClick}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#075985] hover:bg-[#064568] text-white text-sm font-bold transition-colors"
                  >
                    Hire Now
                    <ArrowUpRight size={16} />
                  </a>
                </div>

                {/* MOBILE BENEFITS - ALWAYS VISIBLE */}
                <div
                  className={`lg:hidden relative z-10 px-6 pb-6 ${
                    isLightMode ? 'bg-white' : 'bg-[#173A53]'
                  }`}
                >
                  <div
                    className={`border-t pt-5 ${
                      isLightMode ? 'border-slate-100' : 'border-white/10'
                    }`}
                  >
                    <h4
                      className={`text-[10px] font-bold tracking-[1.5px] uppercase mb-4 ${
                        isLightMode ? 'text-[#075985]' : 'text-slate-300'
                      }`}
                    >
                      Key Benefits
                    </h4>

                    <ul className="space-y-3">
                      {model.features &&
                        model.features.map((feature, featureIdx) => (
                          <li
                            key={featureIdx}
                            className="flex items-start gap-2"
                          >
                            <Check
                              size={15}
                              className="text-[#075985] shrink-0 mt-0.5"
                              strokeWidth={2.5}
                            />

                            <span
                              className={`text-xs font-semibold leading-snug ${
                                isLightMode
                                  ? 'text-slate-700'
                                  : 'text-slate-200'
                              }`}
                            >
                              {feature}
                            </span>
                          </li>
                        ))}
                    </ul>

                    <a
                      href="#quote-form"
                      onClick={handleHireClick}
                      className="mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#075985] hover:bg-[#064568] text-white text-sm font-bold transition-colors"
                    >
                      Hire Now
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>

              </article>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div
          className={`max-w-7xl mx-auto mt-10 px-6 py-6 sm:px-8 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-5 ${
            isLightMode
              ? 'bg-[#EDF3F7] border border-[#E0E9EF]'
              : 'bg-white/10 border border-white/10'
          }`}
        >
          <div className="text-center sm:text-left">
            <h3
              className={`text-base font-extrabold ${
                isLightMode ? 'text-[#172B45]' : 'text-white'
              }`}
            >
              Looking for the right engagement model?
            </h3>

            <p
              className={`text-xs mt-1 ${
                isLightMode ? 'text-slate-600' : 'text-slate-300'
              }`}
            >
              Let's discuss your project and find the right way to work together.
            </p>
          </div>

          <Link
            to={buttonLink}
            className="inline-flex items-center gap-2 shrink-0 px-6 py-3 rounded-lg bg-[#075985] hover:bg-[#064568] text-white text-sm font-bold transition-all"
          >
            {buttonText}
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </Container>
    </section>
  );
};

export default EngagementModelsSection;
