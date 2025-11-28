import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteRight, FaPlay, FaStar, FaMapMarkerAlt, FaLinkedin } from 'react-icons/fa';
import { useTranslation, Trans } from 'react-i18next';

const Testimonials = () => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: 'Monica Rodriguez',
      role: t('home.testimonials.cards.0.role'),
      hospital: 'Charité Berlin',
      location: t('home.testimonials.cards.0.location'),
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&auto=format&fit=crop',
      quote: t('home.testimonials.cards.0.quote'),
      tags: ['Visa Support', 'B2 German', 'Family Relocation']
    },
    {
      id: 2,
      name: 'Dr. Ahmed Hassan',
      role: t('home.testimonials.cards.1.role'),
      hospital: 'University Hospital Munich',
      location: t('home.testimonials.cards.1.location'),
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&auto=format&fit=crop',
      quote: t('home.testimonials.cards.1.quote'),
      tags: ['Approbation', 'Blue Card', 'Housing']
    },
    {
      id: 3,
      name: 'Sarah Okonkwo',
      role: t('home.testimonials.cards.2.role'),
      hospital: 'Klinikum Stuttgart',
      location: t('home.testimonials.cards.2.location'),
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800&auto=format&fit=crop',
      quote: t('home.testimonials.cards.2.quote'),
      tags: ['Career Growth', 'Integration', 'Mentorship']
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  return (
    <section className="relative py-32 overflow-hidden bg-gray-900 text-white">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-900 via-medical-blue-900 to-gray-900 opacity-90"></div>
        
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-medical-blue-500 rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-healing-teal-500 rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6"
          >
            <FaStar className="text-warm-gold-500" />
            <span className="text-sm font-medium text-gray-300">{t('home.testimonials.badge')}</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            <Trans i18nKey="home.testimonials.title" components={{ 1: <span className="text-transparent bg-clip-text bg-gradient-to-r from-healing-teal-400 to-medical-blue-400" /> }} />
          </motion.h2>
        </div>

        {/* Main Slider */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Image Side */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={testimonials[activeIndex].image}
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 hover:scale-110 transition-transform">
                    <FaPlay className="text-white text-2xl ml-1" />
                  </button>
                </div>

                {/* Floating Info Card */}
                <div className="absolute bottom-6 left-6 right-6">
                  <motion.div
                    key={`info-${activeIndex}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-xs font-medium text-green-300 uppercase tracking-wider">{t('home.testimonials.verified')}</span>
                    </div>
                    <p className="font-bold text-lg">{testimonials[activeIndex].hospital}</p>
                    <p className="text-sm text-gray-300">{testimonials[activeIndex].location}</p>
                  </motion.div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-warm-gold-500/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-medical-blue-500/20 rounded-full blur-2xl"></div>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-7 relative z-10">
              <FaQuoteRight className="text-6xl text-white/5 absolute -top-10 -left-0" />
              
              <div className="pl-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={testimonials[activeIndex].id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 className="text-3xl md:text-4xl font-display font-bold mb-2">
                      {testimonials[activeIndex].name}
                    </h3>
                    <p className="text-xl text-healing-teal-400 mb-8 font-medium">
                      {testimonials[activeIndex].role}
                    </p>

                    <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8 italic">
                      "{testimonials[activeIndex].quote}"
                    </p>

                    <div className="flex flex-wrap gap-3 mb-10">
                      {testimonials[activeIndex].tags.map((tag, i) => (
                        <span key={i} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 hover:bg-white/10 transition-colors">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Controls */}
                <div className="flex items-center gap-6">
                  <div className="flex gap-2">
                    {testimonials.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveIndex(idx);
                          setIsAutoPlaying(false);
                        }}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          activeIndex === idx ? 'w-12 bg-warm-gold-500' : 'w-3 bg-white/20 hover:bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                  
                  <div className="flex-1 h-px bg-white/10"></div>
                  
                  <a href="#" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                    <FaLinkedin className="text-lg" />
                    <span>{t('home.testimonials.viewProfile')}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
