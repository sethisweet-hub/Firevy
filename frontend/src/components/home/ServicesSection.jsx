
import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Code2,
  Smartphone,
  Palette,
  Package,
  ClipboardCheck,
  Users,
  Plug,
  Cloud,
  Sparkles
} from 'lucide-react';
import Container from '../common/Container';

const defaultServices = [
  {
    title: 'Web Development',
    slug: 'web-development',
    description: 'We offer a broad spectrum of web development services to fully tap into the capabilities offered by modern web technologies.',
    iconKey: 'web'
  },
  {
    title: 'Mobile App Development',
    slug: 'mobile-app-development',
    description: 'End-to-end mobile apps development, from business analysis, design to testing and deployment or online market publication.',
    iconKey: 'mobile'
  },
  {
    title: 'UI/UX Design',
    slug: 'ui-ux-design',
    description: 'Comprehensive UI/UX services that include idea to the wireframes, web and mobile app design, consulting, and branding using the latest tools and technologies.',
    iconKey: 'design'
  },
  {
    title: 'Product Development',
    slug: 'product-development',
    description: 'Full-spectrum product development ideation to deployment. Product consultation, Product enhancement, MVP (Minimum Viable Product) and support services with an NDA.',
    iconKey: 'product'
  },
  {
    title: 'Software Testing',
    slug: 'software-testing-qa',
    description: 'Quality Assurance (QA) and software testing services ensuring top-notch stability, automated validation, and zero-defect performance.',
    iconKey: 'testing'
  },
  {
    title: 'Hire Dedicated Developers',
    slug: 'dedicated-developers',
    description: 'Hire a dedicated developer team to scale your tech capabilities with flexible engagement models and proven senior engineers.',
    iconKey: 'users'
  },
  {
    title: 'API Integration & Development',
    slug: 'api-integration-development',
    description: 'Integrate third-party APIs and build robust custom microservices for seamless enterprise interoperability and data sync.',
    iconKey: 'api'
  },
  {
    title: 'Cloud Development',
    slug: 'cloud-solutions',
    description: 'Cloud development and infrastructure management on AWS, Azure, and Google Cloud with high availability architectures.',
    iconKey: 'cloud'
  }
];

const serviceIcons = {
  web: Code2,
  mobile: Smartphone,
  design: Palette,
  product: Package,
  testing: ClipboardCheck,
  users: Users,
  api: Plug,
  cloud: Cloud
};

const renderServiceIcon = (key) => {
  const Icon = serviceIcons[key] || Code2;

  return (
    <div className="flex h-[58px] w-[58px] items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] transition-all duration-300 group-hover:bg-[#2563EB] group-hover:text-white group-hover:rotate-3">
      <Icon className="h-7 w-7" strokeWidth={1.8} />
    </div>
  );
};

export const ServicesSection = ({ data }) => {
  const title = data?.title || 'Our Services';

  const description = data?.description ||
    "We offer comprehensive services to develop digital solutions & manage complete product lifecycle.\nWe’ve robust work history with diverse business services.";

  const rawServices = (
    data?.services &&
    Array.isArray(data.services) &&
    data.services.filter(service => service.isActive !== false).length > 0
  )
    ? data.services.filter(service => service.isActive !== false)
    : defaultServices;

  const services = rawServices.slice(0, 8);

  return (
    <section className="relative overflow-hidden border-b border-[#E5ECF5] bg-white py-20 lg:py-24">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-sky-100/50 blur-3xl" />

      <Container className="relative z-10 max-w-[1240px]">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
            <Sparkles className="h-4 w-4 text-[#2563EB]" />
            <span className="text-xs font-bold tracking-[0.16em] text-[#2563EB]">
              WHAT WE DO
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-[#172B4D] sm:text-4xl lg:text-[42px]">
            {title}
            <span className="text-[#2563EB]">.</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#2563EB]" />

          <p className="mx-auto mt-6 max-w-2xl whitespace-pre-line text-[15px] leading-8 text-[#64748B] sm:text-base">
            {description}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service, idx) => {
            const titleText = service.title ||
              (service.titleLine1
                ? `${service.titleLine1} ${service.titleLine2 || ''}`
                : defaultServices[idx % defaultServices.length].title);

            const slug = service.slug ||
              service.link?.replace('/services/', '') ||
              defaultServices[idx % defaultServices.length].slug;

            const desc = service.description ||
              service.desc ||
              defaultServices[idx % defaultServices.length].description;

            const iconKey = service.iconKey ||
              service.icon ||
              defaultServices[idx % defaultServices.length].iconKey;

            return (
              <article
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5ECF5] bg-white p-6 shadow-[0_4px_24px_rgba(23,43,77,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(37,99,235,0.11)] sm:p-7"
              >

                {/* Top accent */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-[#2563EB] transition-all duration-500 group-hover:w-full" />

                <div>

                  {/* Icon */}
                  <div className="mb-6">
                    {service.image ? (
                      <div className="flex h-[58px] w-[58px] items-center justify-center rounded-2xl bg-blue-50">
                        <img
                          src={service.image}
                          alt={titleText}
                          className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                    ) : (
                      renderServiceIcon(iconKey)
                    )}
                  </div>

                  {/* Card Title */}
                  <h3 className="mb-3 text-xl font-bold leading-snug text-[#172B4D] transition-colors duration-300 group-hover:text-[#2563EB]">
                    {titleText}
                  </h3>

                  {/* Description */}
                  <p className="mb-8 text-sm leading-7 text-[#64748B]">
                    {desc}
                  </p>

                </div>

                {/* Explore Link */}
                <div className="mt-auto border-t border-[#EEF2F8] pt-5">
                  <Link
                    to={`/services/${slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#2563EB] transition-all duration-300 hover:gap-3"
                  >
                    Explore Service
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </div>

              </article>
            );
          })}

        </div>
      </Container>
    </section>
  );
};

export default ServicesSection;
