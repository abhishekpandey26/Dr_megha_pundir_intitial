import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SEO } from './SEO';
import { AboutUsMenu } from './AboutUsMenu';
import { PageFaqSection } from './PageFaqSection';
import { InstagramSection } from './InstagramSection';
import { DERM_ELIXIR_FAQS } from '../data/pageFaqs';
import {
  SITE_URL,
  DOCTOR_PAGE_PATH,
  CORE_MEDICAL_PROCEDURES,
  CORE_MEDICAL_CONDITIONS,
} from '../utils/schema';
import {
  Sparkles,
  ShieldCheck,
  Stethoscope,
  Award,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  ChevronRight,
  Microscope,
  HeartHandshake,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export const AboutDermElixirView: React.FC = () => {
  const { setSelectedTreatmentForBooking, patientToken, currentPatient } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const startBooking = (treatmentName?: string) => {
    setSelectedTreatmentForBooking(treatmentName || '');
    navigate('/booking');
  };

  return (
    <div className="min-h-screen bg-white font-sans" style={{ color: 'var(--ink)' }}>
      <SEO
        title="About Derm Elixir — Skin, Hair & Laser Clinic, Varanasi"
        description="Discover Derm Elixir in Varanasi: a doctor-led dermatology, trichology, and US-FDA approved laser & aesthetic clinic founded by Dr. Megha Pundir Singh inside Gyandeep Medicare Hospital."
        url={`${SITE_URL}/about-derm-elixir`}
        image={`${SITE_URL}/clinic_interior.png`}
        pageType="AboutPage"
        breadcrumbs={[
          { name: 'Home', url: SITE_URL },
          { name: 'About Derm Elixir', url: `${SITE_URL}/about-derm-elixir` },
        ]}
        faqs={DERM_ELIXIR_FAQS}
        procedures={CORE_MEDICAL_PROCEDURES}
        conditions={CORE_MEDICAL_CONDITIONS}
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
              onClick={() => startBooking()}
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
        {/* Hero Section */}
        <section className="relative overflow-hidden" style={{ background: 'var(--cream)' }}>
          <div className="max-w-7xl mx-auto px-5 md:px-16 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="lg:col-span-6 space-y-6"
            >
              <motion.span
                variants={staggerItem}
                className="inline-block text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: 'var(--rose)' }}
              >
                About Our Clinic
              </motion.span>

              <motion.h1
                variants={staggerItem}
                className="font-serif leading-[1.08] tracking-tight text-4xl sm:text-5xl md:text-[56px] font-semibold"
                style={{ color: 'var(--ink)' }}
              >
                Derm Elixir<br />
                <span style={{ color: 'var(--rose)' }}>Skin · Hair · Laser</span>
              </motion.h1>

              <motion.div variants={staggerItem} style={{ width: '48px', height: '2px', background: 'var(--rose)' }} />

              <motion.p
                variants={staggerItem}
                className="speakable-summary text-sm md:text-base leading-relaxed max-w-lg"
                style={{ color: 'var(--ink)', opacity: 0.78 }}
              >
                Founded by Dr. Megha Pundir Singh (MBBS, MD — Skin &amp; V.D.), Derm Elixir brings metro-grade medical dermatology, trichology, and US-FDA approved laser aesthetics to Varanasi inside a calm, sterile clinical setting.
              </motion.p>

              <motion.div variants={staggerItem} className="grid grid-cols-3 gap-4 py-5 border-y" style={{ borderColor: 'var(--border)' }}>
                <div>
                  <div className="font-serif font-bold text-2xl md:text-3xl" style={{ color: 'var(--ink)' }}>130+</div>
                  <div className="text-[10px] uppercase font-bold tracking-wider mt-1" style={{ color: 'var(--rose)' }}>Treatments</div>
                </div>
                <div>
                  <div className="font-serif font-bold text-2xl md:text-3xl" style={{ color: 'var(--ink)' }}>US-FDA</div>
                  <div className="text-[10px] uppercase font-bold tracking-wider mt-1" style={{ color: 'var(--rose)' }}>Laser Tech</div>
                </div>
                <div>
                  <div className="font-serif font-bold text-2xl md:text-3xl" style={{ color: 'var(--ink)' }}>₹500</div>
                  <div className="text-[10px] uppercase font-bold tracking-wider mt-1" style={{ color: 'var(--rose)' }}>Consultation</div>
                </div>
              </motion.div>

              <motion.div variants={staggerItem} className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => startBooking()}
                  className="px-7 py-3.5 text-xs font-bold uppercase tracking-wider rounded-full text-white cursor-pointer border-0 shadow-md transition-all hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, var(--rose) 0%, var(--rose-dark) 100%)' }}
                >
                  Book Consultation
                </button>
                <button
                  onClick={() => navigate('/treatments')}
                  className="px-7 py-3.5 text-xs font-bold uppercase tracking-wider rounded-full cursor-pointer transition-all bg-white border flex items-center gap-1.5"
                  style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
                >
                  Explore Treatments <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative w-full h-[380px] sm:h-[480px] rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="/clinic_interior.webp"
                  alt="Derm Elixir Skin, Hair & Laser Clinic Interior in Varanasi"
                  width={800}
                  height={800}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 bg-white p-5 rounded-2xl shadow-lg border border-stone-100 flex items-center gap-3 max-w-xs">
                <div className="p-2.5 rounded-xl bg-[var(--blush)] text-[var(--rose)]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-serif font-semibold text-sm" style={{ color: 'var(--ink)' }}>
                    Gyandeep Medicare Campus
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5">Samne Ghat, Lanka, Varanasi</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Four Clinical Pillars */}
        <section className="py-20 px-5 md:px-16 bg-white">
          <div className="max-w-7xl mx-auto space-y-12">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--rose)' }}>
                What Sets Us Apart
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-semibold" style={{ color: 'var(--ink)' }}>
                The Derm Elixir Standard
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {[
                {
                  icon: <Stethoscope className="w-6 h-6" />,
                  title: 'Doctor-Led Care',
                  desc: 'Every diagnosis and procedure plan is directly overseen by Dr. Megha Pundir Singh (MD Skin & V.D.).',
                },
                {
                  icon: <ShieldCheck className="w-6 h-6" />,
                  title: 'US-FDA Approved Tech',
                  desc: 'Triple-wavelength diode laser, Q-switched Nd:YAG, RF Microneedling, and medical-grade HydraFacial.',
                },
                {
                  icon: <Microscope className="w-6 h-6" />,
                  title: 'Indian Skin Calibration',
                  desc: 'Peel depths and laser fluences calibrated specifically for Fitzpatrick III–V Indian skin phototypes.',
                },
                {
                  icon: <HeartHandshake className="w-6 h-6" />,
                  title: 'Transparent Ethics',
                  desc: 'Honest clinical advice, clear session expectations, and zero unnecessary procedures.',
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  variants={staggerItem}
                  className="p-7 rounded-2xl border bg-[var(--cream)] space-y-4"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="w-12 h-12 rounded-xl bg-white text-[var(--rose)] flex items-center justify-center shadow-xs">
                    {item.icon}
                  </div>
                  <h3 className="font-serif text-xl font-semibold" style={{ color: 'var(--ink)' }}>
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm leading-relaxed text-stone-600">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Clinic Spaces */}
        <section className="py-20 px-5 md:px-16" style={{ background: 'var(--blush)' }}>
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--rose)' }}>
                  Clinical Infrastructure
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold" style={{ color: 'var(--ink)' }}>
                  Spaces Designed for Precision &amp; Comfort
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => navigate(DOCTOR_PAGE_PATH)}
                  className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white border cursor-pointer"
                  style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
                >
                  Meet Dr. Megha
                </button>
                <button
                  onClick={() => navigate('/about-gyandeep-medicare')}
                  className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white border cursor-pointer"
                  style={{ borderColor: 'var(--border)', color: 'var(--terracotta)' }}
                >
                  About Gyandeep Medicare
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { src: '/hydrafacial_procedure.webp', title: 'Procedure & Laser Suite' },
                { src: '/img1.webp', title: 'Clinical Consultation Room' },
                { src: '/img3.webp', title: 'Aesthetic Care Wing' },
              ].map((img) => (
                <div key={img.title} className="rounded-2xl overflow-hidden bg-white shadow-sm border" style={{ borderColor: 'var(--border)' }}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={img.src} alt={img.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif text-base font-semibold" style={{ color: 'var(--ink)' }}>
                      {img.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PageFaqSection
          title="About Derm Elixir FAQs"
          subtitle="Common questions about our clinic standards, treatments, and booking process."
          faqs={DERM_ELIXIR_FAQS}
        />

        <InstagramSection />

        {/* Contact Strip */}
        <section className="py-20 px-5 md:px-16 bg-[var(--ink)] text-white">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--rose)' }}>
                Visit Derm Elixir
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white">
                Experience Clinical Dermatology in Varanasi
              </h2>
              <div className="space-y-2 text-xs text-stone-300">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[var(--rose)] flex-shrink-0" />
                  N1/66, Inside Gyandeep Medicare Hospital, Nagwa Road, Samne Ghat, Lanka, Varanasi — 221005
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[var(--rose)] flex-shrink-0" />
                  Mon–Sat: 10:00 AM – 08:00 PM · Sunday: By Prior Appointment
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[var(--rose)] flex-shrink-0" />
                  +91 9120010762
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => startBooking()}
                className="px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white cursor-pointer border-0 flex items-center gap-2"
                style={{ background: 'var(--rose)' }}
              >
                <Sparkles className="w-4 h-4" /> Book Consult
              </button>
              <a
                href="https://wa.me/919120010762"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-[var(--ink)] flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[var(--rose)]" /> WhatsApp
              </a>
              <a
                href="https://maps.app.goo.gl/tVbQy7kL5WnFp1Y17"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider border border-white/25 text-white flex items-center gap-2"
              >
                <Navigation className="w-4 h-4 text-[var(--rose)]" /> Directions
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

