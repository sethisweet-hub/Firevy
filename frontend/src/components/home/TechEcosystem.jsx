
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Layers3 } from 'lucide-react';
import Container from '../common/Container';
import IconRenderer from '../common/IconRenderer';
import technologyApi from '../../services/technologyApi';

export const TechEcosystem = () => {
  const [techList, setTechList] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = [
    'All',
    'Frontend',
    'Backend',
    'Mobile',
    'Database',
    'Cloud',
    'DevOps',
    'AI'
  ];

  useEffect(() => {
    const fetchTech = async () => {
      try {
        const res = await technologyApi.getTechnologies();
        setTechList(res.data || []);
      } catch (err) {
        console.error('[Tech Fetch Error]', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTech();
  }, []);

  const filteredTech = activeCategory === 'All'
    ? techList
    : techList.filter(
        tech => tech.category === activeCategory
      );

  return (
    <section className="relative overflow-hidden bg-[#F5F8FE] py-20 lg:py-24">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-sky-100/60 blur-3xl" />

      <Container className="relative z-10">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
            <Sparkles className="h-4 w-4 text-[#2563EB]" />
            <span className="text-xs font-bold tracking-[0.16em] text-[#2563EB]">
              OUR TECHNOLOGY ECOSYSTEM
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#172B4D] sm:text-4xl lg:text-[42px]">
            Battle-Tested Tech Stack &{' '}
            <span className="text-[#2563EB]">
              Modern Frameworks
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#2563EB]" />

          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-8 text-[#64748B] sm:text-base">
            We leverage enterprise-proven technologies and cutting-edge frameworks to build high-performance software systems that scale with confidence.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-2.5">
          {categories.map(category => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-md shadow-blue-200'
                    : 'border-[#E2EAF5] bg-white text-[#64748B] hover:border-blue-300 hover:text-[#2563EB]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Technology Cards */}
        {loading ? (
          <div className="py-12 text-center text-sm font-medium text-[#64748B]">
            Loading technologies...
          </div>
        ) : filteredTech.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredTech.map((tech, idx) => (
                <motion.div
                  key={tech._id || idx}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.3,
                    delay: (idx % 6) * 0.04
                  }}
                  className="group flex min-h-[155px] flex-col items-center justify-center rounded-2xl border border-[#E2EAF5] bg-white p-5 text-center shadow-[0_4px_20px_rgba(23,43,77,0.035)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_14px_30px_rgba(37,99,235,0.10)]"
                >
                  {/* Technology Icon */}
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] transition-all duration-300 group-hover:rotate-3 group-hover:bg-[#2563EB] group-hover:text-white">
                    <IconRenderer
                      name={tech.icon}
                      className="h-6 w-6"
                    />
                  </div>

                  {/* Technology Name */}
                  <h4 className="text-sm font-bold text-[#172B4D] transition-colors duration-300 group-hover:text-[#2563EB]">
                    {tech.name}
                  </h4>

                  {/* Category */}
                  <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                    {tech.category}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-dashed border-blue-200 bg-white px-5 py-12 text-center">
            <Layers3 className="mx-auto mb-3 h-8 w-8 text-blue-300" />
            <p className="text-sm font-medium text-[#64748B]">
              No technologies found in this category.
            </p>
          </div>
        )}

      </Container>
    </section>
  );
};

export default TechEcosystem;
