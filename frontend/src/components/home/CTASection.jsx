
import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Sparkles,
  Code2,
  Layers3,
  Rocket
} from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';

export const CTASection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F3F7FC] py-20 lg:py-28">

      {/* Background decoration */}
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative z-10"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold tracking-wider text-blue-700 shadow-sm">
              <Sparkles size={16} />
              TRANSFORM YOUR VISION INTO SOFTWARE
            </div>

            <h2 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-[#172B4D] sm:text-5xl lg:text-6xl">
              Have an Idea?
              <span className="mt-2 block text-blue-600">
                Let's Build It Together.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Whether you need to launch a new SaaS MVP, scale legacy
              microservices, or integrate private enterprise AI, our
              engineering team is ready.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button
                to="/contact"
                variant="primary"
                size="lg"
                icon={ArrowRight}
              >
                Start a Project
              </Button>

              <Button
                to="/contact"
                variant="outline"
                size="lg"
                icon={Calendar}
              >
                Book a Consultation
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-slate-500">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
              Let's turn your next big idea into reality.
            </div>
          </motion.div>

          {/* Right Visual Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-white p-7 shadow-2xl shadow-blue-100/70 sm:p-10">

              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-blue-100/70 blur-2xl" />
              <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-sky-100/70 blur-2xl" />

              <div className="relative">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                      Your Next Big Move
                    </p>
                    <h3 className="mt-2 text-2xl font-extrabold text-[#172B4D]">
                      Build. Innovate. Grow.
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                    <Rocket size={27} />
                  </div>
                </div>

                <div className="my-9 rounded-2xl bg-[#F3F7FC] p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#172B4D]">
                      Your Project Journey
                    </span>
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                      Let's Begin
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4 rounded-xl border border-blue-100 bg-white p-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Sparkles size={21} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#172B4D]">
                          Share Your Vision
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Tell us about your idea
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-blue-100 bg-white p-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Code2 size={21} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#172B4D]">
                          Engineer Your Solution
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Plan, develop and innovate
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-blue-100 bg-white p-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Layers3 size={21} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#172B4D]">
                          Launch and Grow
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Take your product forward
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-500">
                    Ready when you are.
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
                    <ArrowRight size={19} />
                  </span>
                </div>

              </div>
            </div>

            {/* Floating decoration */}
            <div className="absolute -right-4 top-1/3 hidden h-16 w-16 rounded-2xl border border-blue-100 bg-white shadow-lg sm:flex sm:items-center sm:justify-center">
              <Code2 className="text-blue-600" size={27} />
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};

export default CTASection;
