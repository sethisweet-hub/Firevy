
import React, { useState, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Upload,
  CheckCircle2,
  Star,
  Mail,
  Phone,
  Globe,
  ShieldCheck,
  ArrowUpRight
} from 'lucide-react';

import SEO from '../components/common/SEO';
import Container from '../components/common/Container';
import BRAND from '../constants/brand';
import contactApi from '../services/contactApi';
import NewsletterSubscribeBanner from '../components/common/NewsletterSubscribeBanner';
import SuccessMatrixGrid from '../components/home/SuccessMatrixGrid';
import ProcessWeFollowPillStages from '../components/common/ProcessWeFollowPillStages';
import { BrandLogoMarquee } from '../components/common/BrandLogoMarquee';
import InnovativeSolutionVideo from '../components/home/InnovativeSolutionVideo';
import ClientStoryVideoSlider from '../components/common/ClientStoryVideoSlider';
import AboutKeyMetrics from '../components/home/AboutKeyMetrics';
import TrustedBrandsGrid from '../components/common/TrustedBrandsGrid';
import FeaturedInLogosGrid from '../components/home/FeaturedInLogosGrid';
import TrustRecognitionBanner from '../components/home/TrustRecognitionBanner';
import OurOfficesGrid from '../components/common/OurOfficesGrid';
import ClientReviewsDarkSection from '../components/home/ClientReviewsDarkSection';

const metricsData = [
  { number: '23+', label: 'Years Experience' },
  { number: '2800+', label: 'Satisfied Clients' },
  { number: '1500+', label: 'Completed Projects' },
  { number: '200+', label: 'IT Professionals' },
  { number: '95%', label: 'Client Retention' },
  { number: '18+', label: 'Industries Served' }
];

const inputClass =
  'w-full px-4 py-3.5 text-sm rounded-xl border border-slate-200 bg-slate-50/70 text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10';

const selectClass =
  'w-full px-4 py-3.5 text-sm rounded-xl border border-slate-200 bg-slate-50/70 text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 cursor-pointer';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    service: '',
    budget: '',
    projectType: '',
    message: '',
    subscribeNewsletter: true
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [isCaptchaChecked, setIsCaptchaChecked] = useState(false);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [dateStartIndex, setDateStartIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [serverError, setServerError] = useState(null);

  const fileInputRef = useRef(null);

  const getUpcomingDays = () => {
    const days = [];
    const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() + 1);

    for (let i = 0; i < 14; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);

      days.push({
        dayName: weekdays[d.getDay()],
        dateStr: `${months[d.getMonth()]} ${d.getDate()}`,
        fullDate: d.toISOString().split('T')[0]
      });
    }

    return days;
  };

  const upcomingDays = getUpcomingDays();
  const visibleDays = upcomingDays.slice(dateStartIndex, dateStartIndex + 6);

  const handlePrevDates = () => {
    setDateStartIndex(prev => Math.max(0, prev - 1));
  };

  const handleNextDates = () => {
    setDateStartIndex(prev => Math.min(upcomingDays.length - 6, prev + 1));
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit. Please upload a smaller file.');
        e.target.value = '';
        return;
      }

      setSelectedFile(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);

    if (!formData.name || !formData.email || !formData.phone || !formData.service || !formData.projectType || !formData.message) {
      setServerError('Please fill in all required fields marked with *');
      return;
    }

    if (!isCaptchaChecked) {
      setServerError('Please verify that you are human before submitting.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        ...formData,
        scheduledSlot: upcomingDays[selectedDateIndex]
          ? `${upcomingDays[selectedDateIndex].dayName}, ${upcomingDays[selectedDateIndex].dateStr}`
          : 'Not selected',
        fileName: selectedFile ? selectedFile.name : null
      };

      await contactApi.submitInquiry(payload);
      setSubmitSuccess(true);
    } catch (err) {
      console.error('[Contact Submission Error]', err);
      setServerError(
        err?.response?.data?.message ||
        'Unable to submit your request right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitSuccess(false);
    setFormData({
      name: '',
      email: '',
      countryCode: '+91',
      phone: '',
      service: '',
      budget: '',
      projectType: '',
      message: '',
      subscribeNewsletter: true
    });
    setSelectedFile(null);
    setIsCaptchaChecked(false);
    setSelectedDateIndex(0);
    setDateStartIndex(0);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const contactCards = [
    {
      title: 'Sales',
      description: 'Discuss your next project with our team.',
      icon: Phone,
      details: [
        { label: 'IN', value: '+91 7069370629', href: 'tel:+917069370629' },
        { label: 'Email', value: 'contact@firevy.co', href: 'mailto:contact@firevy.co' }
      ]
    },
    {
      title: 'Careers',
      description: 'Explore opportunities and join our team.',
      icon: Mail,
      details: [
        { label: 'IN', value: '+91-909-997-6034', href: 'tel:+919099976034' },
        { label: 'US', value: '+1-754-258-7670', href: 'tel:+17542587670' },
        { label: 'Email', value: 'careers@firevy.co', href: 'mailto:careers@firevy.co' }
      ]
    },
    {
      title: 'Our Products',
      description: 'Discover our specialized software solutions.',
      icon: Globe,
      details: [
        { label: 'Website', value: 'Vidyalaya School Software', href: 'https://www.vidyalayaschoolsoftware.com' },
        { label: 'Website', value: 'OccuCare', href: 'https://www.occucare.co.in' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FC] text-slate-900 font-sans">
      <SEO
        title={`Contact Us | Free 30-Min Strategy Call | ${BRAND.name}`}
        description={`Get a Free 30-Min Strategy Call with ${BRAND.name} software experts. Connect with us for enterprise web, mobile, AI & cloud development.`}
        canonical="/contact"
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-white pt-32 sm:pt-36 pb-16 sm:pb-20">
        <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-blue-100/60 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-sky-100/50 blur-3xl pointer-events-none" />

        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700 mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              Let's Connect
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold leading-[1.1] tracking-tight text-slate-950">
              Let's Build Something
              <span className="block text-blue-700">Great Together.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-8 text-slate-600">
              Every great project starts with a conversation. Connect with {BRAND.name} experts
              and let's turn your ideas into powerful digital solutions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-600">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
                NDA Protected
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
                Free Consultation
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <span className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-blue-600" />
                Expert Guidance
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* MAIN CONTACT AREA */}
      <section className="py-16 sm:py-20 relative">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

            {/* LEFT SIDE */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                  Our Track Record
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                  Results that speak for themselves.
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-7 text-slate-600">
                  We combine experience, innovation and dedication to help businesses move forward.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {metricsData.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300"
                  >
                    <div className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-blue-700">
                      {item.number}
                    </div>
                    <div className="mt-2 text-xs sm:text-sm font-semibold text-slate-600">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* REVIEW CARD */}
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <img
                      src="/images/clutch.png"
                      alt="Clutch"
                      className="h-6 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                    <span className="text-lg font-extrabold text-slate-800">Clutch</span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  Firevy Software Solutions successfully implemented all UX and design features
                  on the app. The team has consistently delivered on time, provided daily updates
                  on the project's progress, and communicated smoothly throughout the engagement.
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <img
                    src="/images/derrick_surratt.webp"
                    alt="Derrick Surratt"
                    className="w-12 h-12 rounded-full object-cover border border-slate-200"
                    onError={(e) => {
                      e.target.src = '/images/smit_shah.webp';
                    }}
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Derrick Surratt</h4>
                    <span className="text-xs text-slate-500">Arkansas</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/60 overflow-hidden">
                <div className="bg-[#123B70] px-6 sm:px-9 py-7 sm:py-8 text-white">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
                    Start a Conversation
                  </span>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                    Get a Free 30-Min Strategy Call
                  </h2>
                  <p className="mt-2 text-sm text-blue-100">
                    Tell us about your idea. Our experts will get back to you.
                  </p>
                </div>

                {submitSuccess ? (
                  <div className="p-8 sm:p-12 text-center space-y-4">
                    <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto text-blue-600">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <h3 className="text-2xl font-extrabold text-slate-900">
                      Request Submitted!
                    </h3>

                    <p className="text-sm leading-7 text-slate-600 max-w-md mx-auto">
                      Thank you for reaching out,{' '}
                      <span className="font-bold text-slate-900">{formData.name}</span>.
                      Our team will connect with you soon.
                    </p>

                    <button
                      onClick={resetForm}
                      className="mt-3 px-7 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm transition-colors"
                    >
                      Book Another Consultation
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">

                    <div>
                      <h3 className="text-base font-bold text-slate-900">Your Details</h3>
                      <p className="text-xs text-slate-500 mt-1">Fields marked with * are required.</p>
                    </div>

                    {/* NAME + EMAIL */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your name *"
                        className={inputClass}
                      />

                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email address *"
                        className={inputClass}
                      />
                    </div>

                    {/* PHONE + SERVICE */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                        <select
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleInputChange}
                          aria-label="Country Code"
                          className="max-w-[115px] px-3 text-sm bg-slate-100 border-r border-slate-200 text-slate-700 outline-none"
                        >
                          <option value="+91">+91 (IN)</option>
                          <option value="+1">+1 (US)</option>
                          <option value="+44">+44 (UK)</option>
                          <option value="+971">+971 (UAE)</option>
                          <option value="+61">+61 (AU)</option>
                          <option value="+1-ca">+1 (CA)</option>
                        </select>

                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Mobile number *"
                          className="w-full min-w-0 px-3 py-3.5 text-sm bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
                        />
                      </div>

                      <select
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleInputChange}
                        className={selectClass}
                      >
                        <option value="">Interested Service *</option>
                        <option value="Custom Software Development">Custom Software Development</option>
                        <option value="Mobile App Development">Mobile App Development</option>
                        <option value="Web & Enterprise Application">Web & Enterprise Application</option>
                        <option value="AI & Machine Learning Engineering">AI & Machine Learning Engineering</option>
                        <option value="Cloud Infrastructure & DevOps">Cloud Infrastructure & DevOps</option>
                        <option value="UI/UX Architecture & Design">UI/UX Architecture & Design</option>
                        <option value="Dedicated Developers Squad">Dedicated Developers Squad</option>
                        <option value="QA & Security Testing">QA & Security Testing</option>
                      </select>
                    </div>

                    {/* BUDGET + PROJECT TYPE */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className={selectClass}
                      >
                        <option value="">Project Budget</option>
                        <option value="Under $10,000">Under $10,000</option>
                        <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                        <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                        <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                        <option value="$100,000+">$100,000+</option>
                      </select>

                      <select
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className={selectClass}
                      >
                        <option value="">Project Type *</option>
                        <option value="New Product Development">New Product Development</option>
                        <option value="Existing System Modernization">Existing System Modernization</option>
                        <option value="Dedicated Engineering Team">Dedicated Engineering Team</option>
                        <option value="Tech Consulting & Architecture">Tech Consulting & Architecture</option>
                        <option value="Enterprise Maintenance & Support">Enterprise Maintenance & Support</option>
                      </select>
                    </div>

                    {/* MESSAGE */}
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us more about your project *"
                      className={`${inputClass} resize-none`}
                    />

                    {/* FILE UPLOAD */}
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border border-dashed border-blue-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-blue-50/40 hover:bg-blue-50 transition-colors cursor-pointer"
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".jpg,.jpeg,.png,.pdf"
                        className="hidden"
                      />

                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700">
                          <Upload className="w-5 h-5" />
                        </div>

                        <div>
                          <p className="text-sm font-bold text-slate-800">
                            {selectedFile ? selectedFile.name : 'Attach project files'}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            JPG, PNG or PDF · Maximum 5MB
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          fileInputRef.current?.click();
                        }}
                        className="px-5 py-2.5 rounded-xl bg-white border border-blue-200 text-blue-700 text-sm font-bold hover:bg-blue-100 transition-colors"
                      >
                        {selectedFile ? 'Change File' : 'Browse Files'}
                      </button>
                    </div>

                    {/* SCHEDULER */}
                    <div className="pt-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">
                            Schedule your free consultation
                          </h4>
                          <p className="text-xs text-slate-500 mt-1">
                            Select a preferred date for your call.
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold text-blue-700 bg-blue-50 border border-blue-100">
                          <span className="w-2 h-2 rounded-full bg-blue-600" />
                          30 Min Meeting
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mt-4">
                        <button
                          type="button"
                          onClick={handlePrevDates}
                          disabled={dateStartIndex === 0}
                          aria-label="Previous dates"
                          className="w-9 h-14 rounded-xl border border-slate-200 text-blue-700 flex items-center justify-center hover:bg-blue-50 transition-colors disabled:opacity-30 shrink-0"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>

                        <div className="grid grid-cols-6 gap-1.5 sm:gap-2 flex-1">
                          {visibleDays.map((item, idx) => {
                            const actualIndex = dateStartIndex + idx;
                            const isSelected = selectedDateIndex === actualIndex;

                            return (
                              <button
                                key={actualIndex}
                                type="button"
                                onClick={() => setSelectedDateIndex(actualIndex)}
                                className={`py-2 sm:py-3 px-1 rounded-xl text-center transition-all ${
                                  isSelected
                                    ? 'border-2 border-blue-600 bg-blue-50'
                                    : 'border border-slate-200 bg-white hover:border-blue-300'
                                }`}
                              >
                                <span className={`text-[10px] sm:text-xs font-extrabold block ${
                                  isSelected ? 'text-blue-700' : 'text-slate-500'
                                }`}>
                                  {item.dayName}
                                </span>
                                <span className={`text-[10px] sm:text-xs font-bold block mt-1 ${
                                  isSelected ? 'text-blue-700' : 'text-slate-800'
                                }`}>
                                  {item.dateStr}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={handleNextDates}
                          disabled={dateStartIndex >= upcomingDays.length - 6}
                          aria-label="Next dates"
                          className="w-9 h-14 rounded-xl border border-slate-200 text-blue-700 flex items-center justify-center hover:bg-blue-50 transition-colors disabled:opacity-30 shrink-0"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* CHECKBOXES */}
                    <div className="flex flex-col gap-3 pt-2">
                      <label className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          name="subscribeNewsletter"
                          checked={formData.subscribeNewsletter}
                          onChange={handleInputChange}
                          className="w-4 h-4 accent-blue-700"
                        />
                        Subscribe to our Newsletter
                      </label>

                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                        All projects are protected by NDA and IPs.
                      </div>
                    </div>

                    {/* CAPTCHA */}
                    <div className="border border-slate-200 rounded-xl p-3 max-w-[290px] flex items-center justify-between bg-slate-50">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isCaptchaChecked}
                          onChange={(e) => setIsCaptchaChecked(e.target.checked)}
                          className="w-4 h-4 accent-blue-700"
                        />
                        <span className="text-xs font-medium text-slate-700">
                          Verify you are human
                        </span>
                      </label>

                      <div className="text-right">
                        <div className="text-[9px] font-bold text-slate-700 uppercase tracking-tight">
                          CLOUDFLARE
                        </div>
                        <div className="text-[8px] text-slate-400">
                          Privacy · Help
                        </div>
                      </div>
                    </div>

                    {serverError && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600 font-medium">
                        {serverError}
                      </div>
                    )}

                    {/* SUBMIT */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm shadow-lg shadow-blue-700/20 transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Your Request'}
                      {!isSubmitting && <ArrowUpRight className="w-4 h-4" />}
                    </button>

                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* OTHER CONTACT OPTIONS */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-100">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              Get In Touch
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              You Can Also Contact Us By
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-7">
              Reach the right team directly. We're always happy to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactCards.map((card, idx) => {
              const Icon = card.icon;

              return (
                <div
                  key={idx}
                  className="group bg-[#F8FAFD] rounded-2xl border border-slate-200 p-7 hover:bg-white hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-slate-900">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500 leading-6">
                    {card.description}
                  </p>

                  <div className="mt-6 space-y-4">
                    {card.details.map((detail, detailIdx) => (
                      <div key={detailIdx}>
                        <span className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">
                          {detail.label}
                        </span>

                        <a
                          href={detail.href}
                          target={detail.href.startsWith('http') ? '_blank' : undefined}
                          rel={detail.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 hover:text-blue-700 transition-colors break-all"
                        >
                          {detail.value}
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* REVIEW BADGES */}
      <section className="py-12 sm:py-14 bg-[#EAF1FA]">
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-md text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
                Client Recognition
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-950">
                Trusted by clients around the world.
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                We are proud to be one of the top-rated companies on customer review platforms.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full lg:w-auto">
              {[
                { name: 'Google', image: '/images/google.webp', reviews: '900+ REVIEWS', rating: 4 },
                { name: 'Clutch', image: '/images/clutch.png', reviews: '320+ REVIEWS', rating: 5 },
                { name: 'GoodFirms', image: '/images/goodfirms.png', reviews: '200+ REVIEWS', rating: 5 }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 px-5 py-5 min-w-[145px] text-center shadow-sm"
                >
                  <div className="flex items-center justify-center gap-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-5 max-w-[65px] object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                    <span className="text-sm font-extrabold text-slate-900">
                      {item.name}
                    </span>
                  </div>

                  <div className="flex justify-center mt-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < item.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>

                  <span className="block mt-2 text-[10px] font-extrabold text-blue-700 tracking-wider">
                    {item.reviews}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* EXISTING PAGE COMPONENTS */}
      <SuccessMatrixGrid />
      <InnovativeSolutionVideo />
      <BrandLogoMarquee />
      <ProcessWeFollowPillStages />
      <ClientStoryVideoSlider />
      <AboutKeyMetrics />
      <TrustedBrandsGrid />
      <TrustRecognitionBanner />
      <FeaturedInLogosGrid />
      <OurOfficesGrid />
      <ClientReviewsDarkSection />
      <NewsletterSubscribeBanner />
    </div>
  );
};

export default Contact;
