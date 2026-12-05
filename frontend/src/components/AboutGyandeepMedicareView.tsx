import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SEO } from './SEO';
import { AboutUsMenu } from './AboutUsMenu';
import { PageFaqSection } from './PageFaqSection';
import { GYANDEEP_MEDICARE_FAQS } from '../data/pageFaqs';
import { SITE_URL, DOCTOR_PAGE_PATH } from '../utils/schema';
import {
  Building2,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Navigation,
  MessageCircle,
  Calendar,
  ChevronRight,
  Stethoscope,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

export const AboutGyandeepMedicareView: React.FC = () => {
  const { setSelectedTreatmentForBooking, patientToken, currentPatient } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const startBooking = () => {
    setSelectedTreatmentForBooking('');
    navigate('/booking');
  };

  return (
    <div className="min-h-screen bg-white font-sans" style={{ color: 'var(--ink)' }}>
      <SEO
        title="About Gyandeep Medicare Hospital, Varanasi | Home to Derm Elixir"
        description="Learn about Gyandeep Medicare Hospital at Samne Ghat, Lanka, Varanasi — housing Derm Elixir Skin, Hair & Laser Clinic led by Dr. Megha Pundir Singh (MBBS, MD)."
        url={`${SITE_URL}/about-gyandeep-medicare`}
        image={`${SITE_URL}/clinic_interior.png`}
        pageType="AboutPage"
        breadcrumbs={[
          { name: 'Home', url: SITE_URL },
          { name: 'About Gyandeep Medicare', url: `${SITE_URL}/about-gyandeep-medicare` },
        ]}
        faqs={GYANDEEP_MEDICARE_FAQS}
        speakableSelectors={['h1', '.speakable-summary']}
      />

      {/* Top Navigation */}
      <header
        className="fixed top-0 left-0 w-full z-50 bg-cream/90 backdrop-blur-md"
        style={{ borderBottom: '1px solid var(--border)', height: '68px' }}
      >
        <div className="flex justify-between items-center px-5 h-full w-full max-w-7xl mx-auto md:px-16">
          <button
            onClick={() => navigate('/')}
            className="flex flex-col items-start cursor-pointer text-left bg-transparent border-0 p-0"
          >
            <span className="font-serif text-2xl font-semibold leading-none" style={{ color: 'var(--ink)' }}>
              Derm Elixir
            </span>
            <span
              className="text-[10px] font-medium uppercase tracking-[0.1em] leading-none mt-0.5"
              style={{ color: 'var(--terracotta)' }}
            >
              Skin · Hair · Laser
            </span>
          </button>

          <nav className="hidden lg:flex items-center space-x-6">
            <button
              onClick={() => navigate('/')}
              className="text-[13px] font-medium uppercase tracking-[0.05em] transition-colors hover:opacity-70 cursor-pointer bg-transparent border-0 p-0"
              style={{ color: 'var(--ink)' }}
            >
              Home
            </button>
            <AboutUsMenu compactTrigger />
            <button
              onClick={() => navigate('/treatments')}
              className="text-[13px] font-medium uppercase tracking-[0.05em] transition-colors hover:opacity-70 cursor-pointer bg-transparent border-0 p-0"
              style={{ color: 'var(--ink)' }}
            >
              Treatments
            </button>
            <button
              onClick={() => navigate('/gallery')}
              className="text-[13px] font-medium uppercase tracking-[0.05em] transition-colors hover:opacity-70 cursor-pointer bg-transparent border-0 p-0"
              style={{ color: 'var(--ink)' }}
            >
              Gallery
            </button>
            <button
              onClick={() => navigate('/faqs')}
              className="text-[13px] font-medium uppercase tracking-[0.05em] transition-colors hover:opacity-70 cursor-pointer bg-transparent border-0 p-0"
              style={{ color: 'var(--ink)' }}
            >
              FAQs
            </button>
          </nav>

          <div className="flex items-center gap-3">
            {patientToken && currentPatient && (
              <button
                onClick={() => navigate('/patient-portal')}
                className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.05em] rounded-full transition-all cursor-pointer hover:opacity-80 bg-transparent"
                style={{ border: '1px solid var(--terracotta)', color: 'var(--terracotta)' }}
              >
                Dashboard
              </button>
            )}
            <button
              onClick={startBooking}
              className="px-5 py-2 text-xs font-semibold uppercase tracking-[0.05em] rounded-full text-white transition-all active:scale-95 cursor-pointer border-0"
              style={{ background: 'var(--terracotta)' }}
            >
              Book Now
            </button>
          </div>
        </div>
      </header>

      <div className="h-[68px]" />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden" style={{ background: 'var(--cream)' }}>
          <div className="max-w-7xl mx-auto px-5 md:px-16 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div variants={fadeUp} initial="hidden" animate="show" className="lg:col-span-6 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--rose)' }}>
                Hospital Campus · Varanasi
              </span>

              <h1 className="font-serif leading-[1.08] tracking-tight text-4xl sm:text-5xl md:text-[54px] font-semibold" style={{ color: 'var(--ink)' }}>
                Gyandeep Medicare<br />
                <span style={{ color: 'var(--rose)' }}>Hospital, Varanasi</span>
              </h1>

              <div style={{ width: '48px', height: '2px', background: 'var(--rose)' }} />

              <p className="speakable-summary text-sm md:text-base leading-relaxed max-w-lg" style={{ color: 'var(--ink)', opacity: 0.78 }}>
                Located at N1/66, Nagwa Road, Samne Ghat, Lanka, Varanasi, Gyandeep Medicare Hospital is home to Derm Elixir — providing a hygienic, accessible medical environment for dermatology consultations, laser procedures, and clinical hair care.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={startBooking}
                  className="px-7 py-3.5 text-xs font-bold uppercase tracking-wider rounded-full text-white cursor-pointer border-0 shadow-md flex items-center gap-2"
                  style={{ background: 'linear-gradient(135deg, var(--rose) 0%, var(--rose-dark) 100%)' }}
                >
                  <Calendar className="w-4 h-4" /> Book Clinic Visit
                </button>
                <a
                  href="https://maps.app.goo.gl/tVbQy7kL5WnFp1Y17"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 text-xs font-bold uppercase tracking-wider rounded-full bg-white border flex items-center gap-2"
                  style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
                >
                  <Navigation className="w-4 h-4 text-[var(--rose)]" /> Open in Google Maps
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border bg-white p-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="/img3.webp"
                  alt="Gyandeep Medicare Hospital & Derm Elixir Entrance, Samne Ghat, Varanasi"
                  width={598}
                  height={398}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-4 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-serif font-semibold text-base" style={{ color: 'var(--ink)' }}>
                    N1/66, Inside Gyandeep Medicare Hospital
                  </p>
                  <p className="text-xs text-stone-500">Nagwa Road, Samne Ghat, Lanka, Varanasi — 221005</p>
                </div>
                <span
                  className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full w-fit"
                  style={{ background: 'var(--blush)', color: 'var(--terracotta-dark)' }}
                >
                  Samne Ghat · Lanka
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Campus Highlights */}
        <section className="py-20 px-5 md:px-16 bg-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Building2 className="w-6 h-6" />,
                title: 'Hospital-Grade Hygiene',
                desc: 'Situated inside an established medical facility with clinical sterilization standards and clean patient waiting areas.',
              },
              {
                icon: <Stethoscope className="w-6 h-6" />,
                title: 'Dedicated Dermatology Wing',
                desc: 'Houses Derm Elixir’s consultation chamber, laser suite, and procedure room led by Dr. Megha Pundir Singh.',
              },
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                title: 'Convenient South Varanasi Access',
                desc: 'Centrally positioned near Lanka, BHU, Nagwa Road, and Samne Ghat for easy commute across Varanasi.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-8 rounded-2xl border space-y-4"
                style={{ background: 'var(--cream)', borderColor: 'var(--border)' }}
              >
                <div className="w-12 h-12 rounded-xl bg-white text-[var(--rose)] flex items-center justify-center shadow-xs">
                  {card.icon}
                </div>
                <h2 className="font-serif text-xl font-semibold" style={{ color: 'var(--ink)' }}>
                  {card.title}
                </h2>
                <p className="text-xs md:text-sm leading-relaxed text-stone-600">{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="max-w-7xl mx-auto mt-10 flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => navigate(DOCTOR_PAGE_PATH)}
              className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer bg-white flex items-center gap-1.5"
              style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
            >
              About Dr. Megha Pundir <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => navigate('/about-derm-elixir')}
              className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer bg-white flex items-center gap-1.5"
              style={{ borderColor: 'var(--border)', color: 'var(--terracotta)' }}
            >
              About Derm Elixir <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Map & Visiting Details */}
        <section className="py-20 px-5 md:px-16 bg-[var(--ink)] text-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--rose)' }}>
                Directions &amp; Timings
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white">
                Plan Your Visit to Gyandeep Medicare Hospital
              </h2>

              <div className="space-y-4 text-sm text-stone-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[var(--rose)] flex-shrink-0 mt-0.5" />
                  <p>
                    N1/66, Inside Gyandeep Medicare Hospital, Nagwa Road, Samne Ghat, Lanka, Varanasi, Uttar Pradesh 221005
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[var(--rose)] flex-shrink-0 mt-0.5" />
                  <p>
                    Monday – Saturday: 10:00 AM – 08:00 PM<br />
                    Sunday: By Prior Appointment
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[var(--rose)] flex-shrink-0 mt-0.5" />
                  <p>+91 9120010762 / +91 8003767830</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+919120010762"
                  className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-[var(--ink)] flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--rose)]" /> Call Helpline
                </a>
                <a
                  href="https://wa.me/919120010762"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2"
                  style={{ background: 'var(--rose)' }}
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 h-[340px] rounded-2xl overflow-hidden border border-white/10 shadow-lg">
              <iframe
                title="Gyandeep Medicare Hospital Varanasi Map"
                allowFullScreen={true}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.729792078696!2d83.0044547!3d25.2798418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e2de26f74f767%3A0xc3f8373b9e4a3075!2sSamne%20Ghat%2C%20Lanka%2C%20Varanasi%2C%20Uttar%20Pradesh%20221005!5e0!3m2!1sen!2sin!4v1715678901234!5m2!1sen!2sin"
              />
            </div>
          </div>
        </section>

        <PageFaqSection
          title="Gyandeep Medicare Hospital FAQs"
          subtitle="Location, clinic integration, and appointment timings in Samne Ghat, Varanasi."
          faqs={GYANDEEP_MEDICARE_FAQS}
        />
      </main>
    </div>
  );
};

