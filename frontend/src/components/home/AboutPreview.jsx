
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import BRAND from '../../constants/brand';

export const AboutPreview = () => {
  const points = [
    'Digital Transformation & Legacy System Modernization',
    'Enterprise Cloud-Native Microservices Architecture',
    'Custom RAG Generative AI & Autonomous Agent Engineering',
    'Agile Product Delivery with 2-Week Sprint Cadence',
    'Strict SOC2 & ISO-27001 Security Standards'
  ];

  const leftVariants = {
    hidden: { opacity: 0, x: -35 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: 'easeOut' }
    }
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 35 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: 'easeOut', delay: 0.15 }
    }
  };

  const listVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -12 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#F5F8FE] py-20 lg:py-24">
      {/* Background decoration */}
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-sky-100/60 blur-3xl" />

      <Container>
        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">

          {/* Left Image */}
          <motion.div
            variants={leftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative lg:col-span-6"
          >
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-2xl border-2 border-blue-200" />

            <div className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-2 shadow-[0_20px_60px_rgba(37,99,235,0.10)]">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                  alt={`${BRAND.name} Engineering Team Collaboration`}
                  className="h-[350px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[420px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#172B4D]/35 via-transparent to-transparent" />
              </div>

              {/* Floating information card */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8">
                <div>
                  <div className="text-base font-bold text-[#172B4D]">
                    Engineering Excellence
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#64748B]">
                    95% Long-term Client Retention Rate
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold tracking-wide text-[#2563EB]">
                  TOP 1% TALENT
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-5 h-24 w-24 rounded-2xl border-2 border-blue-200" />
          </motion.div>

          {/* Right Content */}
          <motion.div
            variants={rightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col text-left lg:col-span-6"
          >
            {/* Section label */}
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
              <Sparkles className="h-4 w-4 text-[#2563EB]" />
              <span className="text-xs font-bold tracking-[0.16em] text-[#2563EB]">
                WHO WE ARE
              </span>
            </div>

            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#172B4D] sm:text-4xl lg:text-[42px]">
              Technology Expertise. Business Thinking.{' '}
              <span className="text-[#2563EB]">Real Results.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-[#64748B]">
              At {BRAND.name}, we bridge the gap between complex software
              engineering and strategic business growth. We help enterprises
              and high-growth scale-ups turn technological vision into
              high-throughput realities.
            </p>

            {/* Checklist */}
            <motion.div
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-8 space-y-4"
            >
              {points.map((point, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group flex items-start gap-3"
                >
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 transition-colors duration-300 group-hover:bg-[#2563EB]">
                    <CheckCircle2 className="h-4 w-4 text-[#2563EB] transition-colors duration-300 group-hover:text-white" />
                  </div>

                  <span className="text-sm font-medium leading-6 text-[#334155] transition-colors group-hover:text-[#2563EB] sm:text-base">
                    {point}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA */}
            <div className="mt-9 flex items-center">
              <Button to="/about" variant="primary" icon={ArrowRight}>
                Learn More About Us
              </Button>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};

export default AboutPreview;
