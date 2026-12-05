import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { SchemaFaqItem } from '../utils/schema';

interface PageFaqSectionProps {
  title?: string;
  subtitle?: string;
  faqs: SchemaFaqItem[];
  showAllLink?: boolean;
}

export const PageFaqSection: React.FC<PageFaqSectionProps> = ({
  title = 'Frequently Asked Questions',
  subtitle = 'Clear, evidence-based answers from Dr. Megha Pundir Singh at Derm Elixir, Varanasi.',
  faqs,
  showAllLink = true,
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const navigate = useNavigate();

  if (!faqs || faqs.length === 0) return null;

  return (
    <section
      className="py-16 md:py-20 px-5 md:px-16 border-t"
      style={{ background: 'var(--cream)', borderColor: 'var(--border)' }}
      aria-labelledby="page-faq-heading"
    >
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <span
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full"
            style={{ background: 'rgba(184,103,79,0.1)', color: 'var(--terracotta)' }}
          >
            <HelpCircle className="w-3.5 h-3.5" /> Patient FAQs
          </span>
          <h2
            id="page-faq-heading"
            className="font-serif text-3xl md:text-4xl font-semibold"
            style={{ color: 'var(--ink)' }}
          >
            {title}
          </h2>
          <p className="text-sm max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--muted)' }}>
            {subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-white border transition-all overflow-hidden"
                style={{ borderColor: isOpen ? 'var(--terracotta)' : 'var(--border)' }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer bg-transparent border-0"
                >
                  <span
                    className="font-serif text-base md:text-lg font-semibold leading-snug"
                    style={{ color: 'var(--ink)' }}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    style={{ color: 'var(--terracotta)' }}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="px-6 pb-5 pt-1 text-sm leading-relaxed border-t"
                        style={{ color: 'var(--muted)', borderColor: 'rgba(0,0,0,0.05)' }}
                      >
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {showAllLink && (
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => navigate('/faqs')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] hover:opacity-75 transition-opacity cursor-pointer bg-transparent border-0"
              style={{ color: 'var(--terracotta)' }}
            >
              View All 40+ Dermatology FAQs <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

