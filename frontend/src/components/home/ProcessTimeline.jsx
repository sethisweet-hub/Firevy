
import React from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Layout,
  Monitor,
  CheckCircle2,
  Code2,
  Rocket,
  Wrench,
  Search,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import Container from '../common/Container';

const DEFAULT_STEPS = [
  {
    number: '01',
    title: 'Requirement Gathering',
    desc: 'Requirement gathering from both sides and come to the same page.',
    Icon: FileText
  },
  {
    number: '02',
    title: 'Designs, Wireframes, & Mockups',
    desc: 'Creating wireframes & visual designs for flow of web/app/platform.',
    Icon: Layout
  },
  {
    number: '03',
    title: 'Prototype Demo',
    desc: 'Interactive clickable prototype demo of app/web/platform.',
    Icon: Monitor
  },
  {
    number: '04',
    title: 'Changes And Confirmation',
    desc: "Refining details on existing platform. We'll proceed with client's confirmation on the same.",
    Icon: CheckCircle2
  },
  {
    number: '05',
    title: 'Development',
    desc: 'Agile frontend & backend code engineering with clean modular architecture.',
    Icon: Code2
  },
  {
    number: '06',
    title: 'Deployment',
    desc: 'Automated CI/CD pipeline deployment to production cloud infrastructure.',
    Icon: Rocket
  },
  {
    number: '07',
    title: 'Support And Maintenance',
    desc: '24/7 proactive monitoring, security updates, and performance optimizations.',
    Icon: Wrench
  },
  {
    number: '08',
    title: 'SEO',
    desc: 'Search engine optimization, schema structured tags, and performance tuning.',
    Icon: Search
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' }
  }
};

export const ProcessTimeline = ({ data }) => {
  const badge = data?.badge || 'HOW WE WORK';
  const title = data?.title || 'Process We Follow';
  const subtitle =
    data?.subtitle ||
    'A structured 8-step software engineering process designed to ensure transparent delivery and high quality outcomes.';

  const rawSteps =
    data?.steps && Array.isArray(data.steps) && data.steps.length > 0
      ? data.steps
      : DEFAULT_STEPS;

  const steps = rawSteps.map((step, idx) => {
    const fallback = DEFAULT_STEPS[idx % DEFAULT_STEPS.length];

    return {
      number: step.number || fallback.number,
      title: step.title || fallback.title,
      desc: step.desc || fallback.desc,
      Icon: fallback.Icon
    };
  });

  const topSteps = steps.slice(0, 4);
  const bottomStepsDisplayed = steps.slice(4, 8).reverse();

  const renderStepCard = (step, idx, isBottom = false) => {
    const StepIcon = step.Icon || FileText;

    return (
      <motion.div
        key={`${step.number}-${idx}`}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: idx * 0.08 }}
        whileHover={{ y: -7 }}
        className="relative group bg-white border border-[#E2EAF5] rounded-2xl p-6 min-h-[190px] shadow-[0_5px_22px_rgba(23,43,77,0.04)] hover:shadow-[0_15px_35px_rgba(37,99,235,0.10)] hover:border-blue-200 transition-all duration-300 flex flex-col justify-between overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-[#2563EB] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center group-hover:bg-[#2563EB] group-hover:text-white transition-all duration-300">
            <StepIcon size={23} strokeWidth={1.8} />
          </div>

          <span className="text-3xl font-extrabold tracking-tight text-[#DCE8F8] group-hover:text-[#2563EB] transition-colors duration-300">
            {step.number}
          </span>
        </div>

        <div>
          <h3 className="text-base font-bold text-[#172B4D] mb-2 leading-snug group-hover:text-[#2563EB] transition-colors">
            {step.title}
          </h3>

          <p className="text-sm text-[#64748B] leading-relaxed">
            {step.desc}
          </p>
        </div>
      </motion.div>
    );
  };

  return (
    <section className="relative py-20 sm:py-24 bg-[#F5F8FE] text-[#172B4D] border-b border-[#E2EAF5] overflow-hidden">

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

      <Container>
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-[#2563EB] text-xs font-bold tracking-wider uppercase mb-5">
            <Sparkles size={15} />
            {badge}
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#172B4D] leading-tight">
            {title}
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#64748B] leading-relaxed">
            {subtitle}
          </p>

          <div className="w-16 h-1 bg-[#2563EB] rounded-full mx-auto mt-7" />
        </motion.div>

        {/* Desktop Process Flow */}
        <div className="hidden lg:block relative z-10 max-w-6xl mx-auto">

          {/* Top Row: Steps 01–04 */}
          <div className="grid grid-cols-4 gap-5">
            {topSteps.map((step, idx) => renderStepCard(step, idx))}
          </div>

          {/* Connecting Line */}
          <div className="flex items-center justify-end px-10 py-5">
            <div className="flex items-center gap-2 text-[#2563EB]">
              <span className="text-xs font-bold tracking-wider uppercase">
                Continue the journey
              </span>
              <ArrowRight size={18} />
            </div>
          </div>

          {/* Bottom Row: Steps 08–05 */}
          <div className="grid grid-cols-4 gap-5">
            {bottomStepsDisplayed.map((step, idx) =>
              renderStepCard(step, idx, true)
            )}
          </div>
        </div>

        {/* Mobile & Tablet Process Flow */}
        <div className="lg:hidden relative z-10 max-w-2xl mx-auto">
          <div className="absolute left-[23px] top-8 bottom-8 w-px bg-blue-200" />

          <div className="flex flex-col gap-5">
            {steps.map((step, idx) => {
              const StepIcon = step.Icon || FileText;

              return (
                <motion.div
                  key={`${step.number}-${idx}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className="relative flex gap-4 items-start"
                >
                  <div className="relative z-10 w-12 h-12 rounded-xl bg-[#2563EB] text-white shadow-md shadow-blue-200 flex items-center justify-center shrink-0">
                    <StepIcon size={21} strokeWidth={1.8} />
                  </div>

                  <div className="flex-1 bg-white border border-[#E2EAF5] rounded-2xl p-5 shadow-sm hover:border-blue-200 transition-colors">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h3 className="text-base font-bold text-[#172B4D]">
                        {step.title}
                      </h3>

                      <span className="text-xl font-extrabold text-[#2563EB] shrink-0">
                        {step.number}
                      </span>
                    </div>

                    <p className="text-sm text-[#64748B] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </Container>
    </section>
  );
};

export default ProcessTimeline;
