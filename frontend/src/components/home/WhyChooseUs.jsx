
import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Repeat,
  MessageCircle,
  ShieldCheck,
  Cpu,
  Lock,
  Clock,
  LifeBuoy,
  Sparkles
} from 'lucide-react';
import Container from '../common/Container';
import BRAND from '../../constants/brand';

export const WhyChooseUs = () => {
  const pillars = [
    {
      icon: Users,
      title: 'Experienced Developers',
      desc: 'Top 1% pre-vetted engineers with deep expertise in modern tech stacks.'
    },
    {
      icon: Repeat,
      title: 'Agile Development',
      desc: 'Iterative 2-week sprints with full client visibility into code progress.'
    },
    {
      icon: MessageCircle,
      title: 'Transparent Communication',
      desc: 'Direct Slack, Jira, and weekly video standups with zero middleman friction.'
    },
    {
      icon: ShieldCheck,
      title: 'Quality Assurance',
      desc: 'Automated E2E testing, code reviews, and zero-defect deployment standards.'
    },
    {
      icon: Cpu,
      title: 'Scalable Architecture',
      desc: 'Microservices designed to handle millions of queries with zero downtime.'
    },
    {
      icon: Lock,
      title: 'Security First',
      desc: 'Bank-grade encryption, OWASP audits, and SOC2 / HIPAA compliance readiness.'
    },
    {
      icon: Clock,
      title: 'On-Time Delivery',
      desc: 'Strict milestone tracking and 99.4% on-time project completion record.'
    },
    {
      icon: LifeBuoy,
      title: 'Post-Launch Support',
      desc: 'Dedicated SLAs, 24/7 cloud monitoring, and continuous product updates.'
    }
  ];

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-sky-100/50 blur-3xl" />

      <Container className="relative z-10">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
            <Sparkles className="h-4 w-4 text-[#2563EB]" />
            <span className="text-xs font-bold tracking-[0.16em] text-[#2563EB]">
              WHY {BRAND.name.toUpperCase()}
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#172B4D] sm:text-4xl lg:text-[42px]">
            The Engineering Partner Built for{' '}
            <span className="text-[#2563EB]">Long-Term Growth</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#2563EB]" />

          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-8 text-[#64748B] sm:text-base">
            We don't just write code—we design resilient digital infrastructure that accelerates business outcomes.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {pillars.map((item, idx) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 4) * 0.08,
                  ease: 'easeOut'
                }}
                className="group relative overflow-hidden rounded-2xl border border-[#E2EAF5] bg-white p-6 shadow-[0_4px_24px_rgba(23,43,77,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(37,99,235,0.10)] sm:p-7"
              >

                {/* Top accent */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-[#2563EB] transition-all duration-500 group-hover:w-full" />

                {/* Icon */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-[#2563EB] transition-all duration-300 group-hover:rotate-3 group-hover:bg-[#2563EB] group-hover:text-white">
                  <Icon className="h-7 w-7" strokeWidth={1.8} />
                </div>

                {/* Title */}
                <h3 className="mb-3 text-lg font-bold leading-snug text-[#172B4D] transition-colors duration-300 group-hover:text-[#2563EB]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-7 text-[#64748B]">
                  {item.desc}
                </p>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-6 right-6 h-px origin-left scale-x-0 bg-blue-200 transition-transform duration-300 group-hover:scale-x-100" />

              </motion.div>
            );
          })}

        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
