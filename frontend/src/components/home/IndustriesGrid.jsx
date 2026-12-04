
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import Container from '../common/Container';
import IconRenderer from '../common/IconRenderer';
import industryApi from '../../services/industryApi';

export const IndustriesGrid = () => {
  const [industries, setIndustries] = useState([]);

  useEffect(() => {
    const fetchIndustries = async () => {
      try {
        const res = await industryApi.getIndustries();
        setIndustries(res.data || []);
      } catch (err) {
        console.error('[Industry Fetch Error]', err);
      }
    };

    fetchIndustries();
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#F5F8FE] py-20 lg:py-24">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-sky-100/60 blur-3xl" />

      <Container className="relative z-10">

        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
            <Sparkles className="h-4 w-4 text-[#2563EB]" />
            <span className="text-xs font-bold tracking-[0.16em] text-[#2563EB]">
              INDUSTRIES WE TRANSFORM
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#172B4D] sm:text-4xl lg:text-[42px]">
            Tailored Solutions for{' '}
            <span className="text-[#2563EB]">Diverse Domain Verticals</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#2563EB]" />

          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-8 text-[#64748B] sm:text-base">
            We bring deep domain expertise and compliance understanding across key industries worldwide.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {industries.map((ind, idx) => (
            <motion.div
              key={ind._id || idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: (idx % 4) * 0.08,
                ease: 'easeOut'
              }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2EAF5] bg-white p-6 shadow-[0_4px_24px_rgba(23,43,77,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(37,99,235,0.10)] sm:p-7"
            >

              {/* Top accent */}
              <div className="absolute left-0 top-0 h-1 w-0 bg-[#2563EB] transition-all duration-500 group-hover:w-full" />

              <div>
                {/* Industry Icon */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-[#2563EB] transition-all duration-300 group-hover:rotate-3 group-hover:bg-[#2563EB] group-hover:text-white">
                  <IconRenderer
                    name={ind.icon}
                    className="h-7 w-7"
                  />
                </div>

                {/* Industry Name */}
                <h3 className="mb-3 text-xl font-bold leading-snug text-[#172B4D] transition-colors duration-300 group-hover:text-[#2563EB]">
                  {ind.name}
                </h3>

                {/* Industry Description */}
                <p className="mb-7 text-sm leading-7 text-[#64748B]">
                  {ind.description}
                </p>
              </div>

              {/* Explore Link */}
              <div className="mt-auto border-t border-[#EEF2F8] pt-5">
                <Link
                  to="/industries"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#2563EB] transition-all duration-300 hover:gap-3"
                >
                  Explore Industry Solutions
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>

            </motion.div>
          ))}

        </div>

        {/* Empty State */}
        {industries.length === 0 && (
          <div className="py-10 text-center text-sm text-[#64748B]">
            No industries available at the moment.
          </div>
        )}

      </Container>
    </section>
  );
};

export default IndustriesGrid;
