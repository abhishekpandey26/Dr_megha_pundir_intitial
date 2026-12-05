import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { CLINIC_MAP_URL } from '../utils/schema';

type ChatLanguage = 'en' | 'hi';

interface ChatOption {
  id: string;
  label: string;
}

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  options?: ChatOption[];
}

const LANGUAGE_PROMPT_MESSAGE: Message = {
  id: 'lang-prompt',
  text: 'Welcome to Derm Elixir! कृपया अपनी भाषा चुनें / Please choose your preferred language:',
  sender: 'bot',
  options: [
    { id: 'select_en', label: 'English' },
    { id: 'select_hi', label: 'हिन्दी (Hindi)' },
  ],
};

const COPY: Record<
  ChatLanguage,
  {
    headerTitle: string;
    headerSub: string;
    headerStatus: string;
    footer: string;
    mainMenuText: string;
    mainOptions: ChatOption[];
    bookText: string;
    bookOptions: ChatOption[];
    treatmentsText: string;
    treatmentOptions: ChatOption[];
    locationText: string;
    locationOptions: ChatOption[];
    mapDispatchedText: string;
    expertText: string;
    expertOptions: ChatOption[];
    whatsappDispatchedText: string;
    backToMenuOptions: ChatOption[];
    switchLangOption: ChatOption;
  }
> = {
  en: {
    headerTitle: 'Clinical',
    headerSub: 'Concierge',
    headerStatus: 'Live Assistant',
    footer: '© Dermelixir Virtual Sanctuary Assistant',
    mainMenuText:
      'Welcome to Derm Elixir Sanctuary. I am your Clinical Concierge. How may I assist your transformation today?',
    mainOptions: [
      { id: 'book', label: 'Book Appointment' },
      { id: 'treatments', label: 'View Treatments' },
      { id: 'location', label: 'Clinic Location' },
      { id: 'expert', label: 'Speak to Expert' },
      { id: 'switch_hi', label: 'हिन्दी में बात करें' },
    ],
    bookText:
      'Our consultation slots are curated for personalized care (₹500 initial consult). Would you like to proceed to the booking portal now?',
    bookOptions: [
      { id: 'proceed_booking', label: 'Proceed to Booking' },
      { id: 'treatments', label: 'View Treatments' },
      { id: 'main_menu', label: 'Main Menu' },
    ],
    treatmentsText:
      'Dr. Megha Pundir Singh specializes in US-FDA approved Laser Technologies, Advanced Hair Restoration, and Medical Skincare. Which domain interests you?',
    treatmentOptions: [
      { id: 't_laser', label: 'Laser Technology' },
      { id: 't_hair', label: 'Hair Restoration' },
      { id: 't_acne', label: 'Acne Therapy' },
      { id: 'main_menu', label: 'Main Menu' },
    ],
    locationText:
      'We are located at N1/66, Inside Gyandeep Medicare Hospital, Nagwa Road, Samne Ghat, Lanka, Varanasi. Open Mon–Sat, 10:00 AM – 08:00 PM.',
    locationOptions: [
      { id: 'view_map', label: 'View on Map' },
      { id: 'book', label: 'Book Appointment' },
      { id: 'main_menu', label: 'Main Menu' },
    ],
    mapDispatchedText: 'Clinic map opened in a new tab. Anything else I can help you with?',
    expertText:
      'You can call or WhatsApp our clinic helpline directly at +91 9120010762, or book an appointment with Dr. Megha Pundir Singh.',
    expertOptions: [
      { id: 'open_whatsapp', label: 'Chat on WhatsApp' },
      { id: 'proceed_booking', label: 'Proceed to Booking' },
      { id: 'main_menu', label: 'Main Menu' },
    ],
    whatsappDispatchedText: 'WhatsApp chat opened. Would you like help with anything else?',
    backToMenuOptions: [{ id: 'main_menu', label: 'Main Menu' }],
    switchLangOption: { id: 'switch_hi', label: 'हिन्दी' },
  },
  hi: {
    headerTitle: 'क्लिनिकल',
    headerSub: 'सहायक',
    headerStatus: 'लाइव सहायता',
    footer: '© डर्म एलिक्सिर वर्चुअल क्लिनिक सहायक',
    mainMenuText:
      'डर्म एलिक्सिर क्लिनिक (Derm Elixir) में आपका स्वागत है। मैं आपका क्लिनिकल सहायक हूँ। आज मैं आपकी किस प्रकार सहायता कर सकता हूँ?',
    mainOptions: [
      { id: 'book', label: 'अपॉइंटमेंट बुक करें' },
      { id: 'treatments', label: 'उपचार देखें' },
      { id: 'location', label: 'क्लिनिक का पता' },
      { id: 'expert', label: 'डॉक्टर से बात करें' },
      { id: 'switch_en', label: 'Switch to English' },
    ],
    bookText:
      'डॉ. मेघा पुंडीर सिंह से परामर्श शुल्क ₹500 है। क्या आप अभी अपॉइंटमेंट बुकिंग पेज पर जाना चाहेंगे?',
    bookOptions: [
      { id: 'proceed_booking', label: 'बुकिंग शुरू करें' },
      { id: 'treatments', label: 'उपचार देखें' },
      { id: 'main_menu', label: 'मुख्य मेनू' },
    ],
    treatmentsText:
      'डॉ. मेघा पुंडीर सिंह US-FDA प्रमाणित लेज़र उपचार, हेयर रिस्टोरेशन (PRP/GFC), और मेडिकल स्किनकेयर में विशेषज्ञ हैं। आप किस सेवा के बारे में जानना चाहते हैं?',
    treatmentOptions: [
      { id: 't_laser', label: 'लेज़र टेक्नोलॉजी' },
      { id: 't_hair', label: 'हेयर रिस्टोरेशन' },
      { id: 't_acne', label: 'एक्ने थेरेपी' },
      { id: 'main_menu', label: 'मुख्य मेनू' },
    ],
    locationText:
      'हमारा पता: N1/66, ज्ञानदीप मेडिकेयर हॉस्पिटल के अंदर, नगवा रोड, सामने घाट, लंका, वाराणसी। समय: सोमवार से शनिवार, सुबह 10:00 से रात 8:00 बजे तक।',
    locationOptions: [
      { id: 'view_map', label: 'मैप पर देखें' },
      { id: 'book', label: 'अपॉइंटमेंट बुक करें' },
      { id: 'main_menu', label: 'मुख्य मेनू' },
    ],
    mapDispatchedText: 'क्लिनिक का गूगल मैप नए टैब में खोल दिया गया है। क्या आपको कोई और सहायता चाहिए?',
    expertText:
      'आप हमारे क्लिनिक हेल्पलाइन नंबर +91 9120010762 पर कॉल या व्हाट्सएप कर सकते हैं, या ऑनलाइन अपॉइंटमेंट बुक कर सकते हैं।',
    expertOptions: [
      { id: 'open_whatsapp', label: 'व्हाट्सएप पर बात करें' },
      { id: 'proceed_booking', label: 'बुकिंग शुरू करें' },
      { id: 'main_menu', label: 'मुख्य मेनू' },
    ],
    whatsappDispatchedText: 'व्हाट्सएप चैट खोल दी गई है। क्या मैं आपकी और कोई मदद कर सकता हूँ?',
    backToMenuOptions: [{ id: 'main_menu', label: 'मुख्य मेनू' }],
    switchLangOption: { id: 'switch_en', label: 'EN' },
  },
};

export const ChatAgent: React.FC<{ onStartBooking: (treatment?: string) => void }> = ({ onStartBooking }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<ChatLanguage | null>(null);
  const [messages, setMessages] = useState<Message[]>([LANGUAGE_PROMPT_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    if (!isMobile) {
      const autoOpenTimer = setTimeout(() => {
        setIsOpen(true);
      }, 40000);
      return () => clearTimeout(autoOpenTimer);
    }
  }, []);

  const switchLanguage = (nextLang: ChatLanguage) => {
    setLanguage(nextLang);
    const t = COPY[nextLang];
    setMessages((prev) => [
      ...prev,
      {
        id: `${Date.now()}-lang`,
        text: t.mainMenuText,
        sender: 'bot',
        options: t.mainOptions,
      },
    ]);
  };

  const handleOptionClick = (option: ChatOption) => {
    const userMsg: Message = { id: Date.now().toString(), text: option.label, sender: 'user' };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);

      if (option.id === 'select_en' || option.id === 'switch_en') {
        switchLanguage('en');
        return;
      }
      if (option.id === 'select_hi' || option.id === 'switch_hi') {
        switchLanguage('hi');
        return;
      }

      const activeLang: ChatLanguage = language || 'en';
      const t = COPY[activeLang];
      const botResponse: Message = { id: (Date.now() + 1).toString(), text: '', sender: 'bot' };

      if (option.id === 'book') {
        botResponse.text = t.bookText;
        botResponse.options = t.bookOptions;
      } else if (option.id === 'proceed_booking') {
        setIsOpen(false);
        onStartBooking();
        return;
      } else if (option.id === 'treatments') {
        botResponse.text = t.treatmentsText;
        botResponse.options = t.treatmentOptions;
      } else if (option.id === 't_laser') {
        setIsOpen(false);
        onStartBooking('Laser Technology');
        return;
      } else if (option.id === 't_hair') {
        setIsOpen(false);
        onStartBooking('Hair Restoration');
        return;
      } else if (option.id === 't_acne') {
        setIsOpen(false);
        onStartBooking('Acne Therapy');
        return;
      } else if (option.id === 'location') {
        botResponse.text = t.locationText;
        botResponse.options = t.locationOptions;
      } else if (option.id === 'view_map') {
        window.open(CLINIC_MAP_URL, '_blank');
        botResponse.text = t.mapDispatchedText;
        botResponse.options = t.backToMenuOptions;
      } else if (option.id === 'expert') {
        botResponse.text = t.expertText;
        botResponse.options = t.expertOptions;
      } else if (option.id === 'open_whatsapp') {
        window.open(
          'https://api.whatsapp.com/send/?phone=919120010762&text=Hello%21+I+would+like+to+consult+Dr.+Megha+Pundir+Singh.&type=phone_number&app_absent=0',
          '_blank'
        );
        botResponse.text = t.whatsappDispatchedText;
        botResponse.options = t.backToMenuOptions;
      } else {
        botResponse.text = t.mainMenuText;
        botResponse.options = t.mainOptions;
      }

      setMessages((prev) => [...prev, botResponse]);
    }, 600);
  };

  const activeCopy = COPY[language || 'en'];

  return (
    <>
      {/* Proactive Invitation Bubble */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 2, duration: 0.5, ease: 'easeOut' }}
          className="fixed bottom-24 z-[100] bg-white p-4 rounded-2xl shadow-lg whitespace-nowrap hidden md:block"
          style={{ right: '5.5rem', border: '1px solid #EDE2D4' }}
        >
          <div
            className="absolute bottom-[-8px] right-5 w-4 h-4 bg-white transform rotate-45"
            style={{ borderRight: '1px solid #EDE2D4', borderBottom: '1px solid #EDE2D4' }}
          />
          <h5 className="text-[11px] font-bold uppercase tracking-widest mb-1 flex items-center gap-2" style={{ color: '#2A2118' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#4A7C59' }} />
            We&apos;re Online!
          </h5>
          <p className="text-[12px] font-medium" style={{ color: '#7A6E62' }}>
            English / हिन्दी · How may I help?
          </p>
        </motion.div>
      )}

      {/* Floating Toggle Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
        className="fixed bottom-8 right-8 z-[100] w-16 h-16 rounded-full flex items-center justify-center shadow-xl text-white cursor-pointer border-0"
        style={{ background: 'var(--terracotta)' }}
      >
        {isOpen ? <X className="w-7 h-7" /> : <MessageCircle className="w-7 h-7" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className={`fixed z-[100] bg-white/85 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.2)] border border-white/20 flex flex-col overflow-visible transition-all duration-500
              ${window.innerWidth <= 768
                ? 'bottom-0 left-0 right-0 w-full h-[85vh] rounded-t-[32px] rounded-b-none'
                : 'bottom-28 right-8 w-[380px] h-[650px] max-h-[85vh] rounded-[32px]'
              }`}
          >
            {/* Top-Right Close Button (Outside) */}
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat window"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all z-[110] cursor-pointer border-0"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div
              className="p-7 text-white flex items-center justify-between gap-3 relative overflow-hidden rounded-t-[32px]"
              style={{ background: 'linear-gradient(135deg, var(--terracotta) 0%, var(--terracotta-dark) 100%)' }}
            >
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.15)' }}>
                  <span className="material-symbols-outlined" style={{ color: '#FFF9F0' }}>support_agent</span>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold">
                    {activeCopy.headerTitle} <span style={{ color: 'var(--cream)' }}>{activeCopy.headerSub}</span>
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--cream)' }} />
                    <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.75)' }}>
                      {activeCopy.headerStatus}
                    </span>
                  </div>
                </div>
              </div>

              {language && (
                <button
                  type="button"
                  onClick={() => switchLanguage(language === 'en' ? 'hi' : 'en')}
                  className="relative z-10 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/15 hover:bg-white/25 text-white border border-white/25 cursor-pointer transition-colors"
                >
                  {activeCopy.switchLangOption.label}
                </button>
              )}
            </div>

            {/* Messages Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-neutral-50/50"
            >
              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`max-w-[85%] p-5 rounded-[24px] text-[13px] leading-relaxed shadow-sm ${
                      msg.sender === 'user' ? 'rounded-tr-none text-white' : 'rounded-tl-none font-medium'
                    }`}
                    style={
                      msg.sender === 'user'
                        ? { background: 'var(--terracotta)' }
                        : { background: 'var(--blush)', color: 'var(--ink)', border: '1px solid var(--border)' }
                    }
                  >
                    {msg.text}
                  </motion.div>

                  {msg.sender === 'bot' && msg.options && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {msg.options.map((opt) => (
                        <button
                          key={`${msg.id}-${opt.id}`}
                          onClick={() => handleOptionClick(opt)}
                          className="px-4 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all shadow-sm active:scale-95 cursor-pointer"
                          style={{ background: 'white', border: '1px solid var(--terracotta)', color: 'var(--terracotta-dark)' }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'var(--blush)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'white';
                          }}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-2 p-4">
                  <span className="w-1.5 h-1.5 bg-emerald-900/20 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-emerald-900/20 rounded-full animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 bg-emerald-900/20 rounded-full animate-bounce delay-200" />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-white/20 backdrop-blur-md border-t border-white/10 text-center">
              <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-black/40">{activeCopy.footer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
