
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  MessageCircle,
  ArrowUpRight,
  HelpCircle
} from 'lucide-react';
import Container from '../common/Container';

const faqs = [
  {
    question: "How much does a typical software development project cost?",
    answer: "Project pricing depends on scope, complexity, tech stack, and timeline. Small-to-medium enterprise MVPs typically range from $15,000 to $45,000, while complex multi-platform platforms with custom AI microservices are scoped under fixed milestones or dedicated monthly retainers."
  },
  {
    question: "What is your standard development timeline?",
    answer: "Most custom web or mobile MVP applications are delivered within 6 to 12 weeks following 2-week agile sprint iterations. We provide a detailed sprint roadmap during our initial discovery phase."
  },
  {
    question: "How do you select the right technology stack for our product?",
    answer: "We analyze your target user concurrency, performance SLAs, security requirements, and long-term scalability needs. We typically recommend React/Next.js for frontend, Node.js or Python for APIs, and MongoDB or PostgreSQL for persistent databases."
  },
  {
    question: "How quickly can dedicated developers join our project?",
    answer: "Our pre-vetted senior full-stack engineers, cloud architects, and UI/UX designers can onboard into your Slack, GitHub, and daily standups within 48 to 72 hours."
  },
  {
    question: "Are your AI & Machine Learning solutions secure for private enterprise data?",
    answer: "Yes, 100%. We deploy private model instances with vector database isolation so your proprietary enterprise data is encrypted and never shared or trained publicly."
  },
  {
    question: "Do you offer post-launch maintenance and 24/7 cloud support?",
    answer: "Yes, we offer dedicated post-launch SLAs covering continuous infrastructure monitoring, automated security patch updates, feature enhancements, and 24/7 incident response."
  }
];

export const FaqAccordion = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-sky-100/60 blur-3xl" />

      <Container className="relative max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          {/* Left information panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
              <HelpCircle size={15} />
              FREQUENTLY ASKED QUESTIONS
            </div>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#172B4D] md:text-5xl">
              Everything You Need to Know
              <span className="mt-2 block text-blue-600">
                Before Starting
              </span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-slate-600">
              Clear, honest answers to key technical and operational questions.
              Find the information you need before taking the next step with us.
            </p>

            <div className="mt-10 rounded-3xl border border-blue-100 bg-[#F3F7FC] p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                <MessageCircle size={23} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#172B4D]">
                Still have questions?
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                Let's discuss your project requirements and find the right
                solution for your business.
              </p>

              <a
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200"
              >
                Talk to Our Team
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* Right FAQ accordion */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-blue-200 bg-[#F3F7FC] shadow-lg shadow-blue-100/60'
                      : 'border-slate-200 bg-white hover:border-blue-200 hover:shadow-md'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                        isOpen
                          ? 'bg-blue-600 text-white'
                          : 'bg-blue-50 text-blue-600'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <span className="flex-1 pr-2 text-sm font-bold leading-6 text-[#172B4D] sm:text-base">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? 'rotate-180 bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <ChevronDown size={19} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="ml-[4.5rem] mr-5 border-t border-blue-100 pb-6 pt-4 sm:ml-[5rem] sm:mr-6">
                          <p className="text-sm leading-7 text-slate-600">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>
      </Container>
    </section>
  );
};

export default FaqAccordion;
