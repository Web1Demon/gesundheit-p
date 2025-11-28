import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaStethoscope, FaHeartbeat, FaHospital, FaArrowRight, FaMapMarkerAlt, FaEuroSign } from 'react-icons/fa';
import { useTranslation, Trans } from 'react-i18next';

const Opportunities = () => {
  const { t } = useTranslation();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const opportunities = [
    {
      icon: FaStethoscope,
      title: t('home.opportunities.cards.0.title'),
      subtitle: t('home.opportunities.cards.0.subtitle'),
      description: t('home.opportunities.cards.0.description'),
      salary: '4,000 - 8,500',
      locations: t('home.opportunities.cards.0.locations'),
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2000&auto=format&fit=crop',
      color: 'blue'
    },
    {
      icon: FaHeartbeat,
      title: t('home.opportunities.cards.1.title'),
      subtitle: t('home.opportunities.cards.1.subtitle'),
      description: t('home.opportunities.cards.1.description'),
      salary: '2,800 - 4,200',
      locations: t('home.opportunities.cards.1.locations'),
      image: 'https://images.unsplash.com/photo-1584515933487-779824d29609?q=80&w=2000&auto=format&fit=crop',
      color: 'teal'
    },
    {
      icon: FaHospital,
      title: t('home.opportunities.cards.2.title'),
      subtitle: t('home.opportunities.cards.2.subtitle'),
      description: t('home.opportunities.cards.2.description'),
      salary: '3,000 - 4,500',
      locations: t('home.opportunities.cards.2.locations'),
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2000&auto=format&fit=crop',
      color: 'orange'
    }
  ];

  return (
    <section ref={containerRef} className="relative py-32 bg-white overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-teal-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold text-gray-900 mb-6">
              <Trans i18nKey="home.opportunities.title" components={{ 1: <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500" /> }} />
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              {t('home.opportunities.subtitle')}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block"
          >
            <button className="text-lg font-bold text-gray-900 border-b-2 border-gray-900 pb-1 hover:text-blue-600 hover:border-blue-600 transition-all">
              {t('home.opportunities.viewAll')}
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {opportunities.map((opp, index) => (
            <motion.div
              key={index}
              style={{ y: index % 2 === 1 ? y : 0 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group relative h-[600px] rounded-3xl overflow-hidden cursor-pointer"
            >
              {/* Background Image with Parallax Effect */}
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <img 
                  src={opp.image} 
                  alt={opp.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className={`w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white text-2xl border border-white/20 group-hover:bg-${opp.color}-500 group-hover:border-${opp.color}-400 transition-colors duration-500`}>
                    <opp.icon />
                  </div>
                  <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium flex items-center gap-2">
                    <FaMapMarkerAlt /> {opp.locations}
                  </div>
                </div>

                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl font-display font-bold text-white mb-2">{opp.title}</h3>
                  <p className={`text-${opp.color}-300 font-medium mb-4`}>{opp.subtitle}</p>
                  
                  <p className="text-gray-300 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-3">
                    {opp.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-white/10 pt-6">
                    <div>
                      <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">{t('home.opportunities.cards.0.salaryLabel')}</p>
                      <div className="flex items-center text-white font-bold text-xl">
                        <FaEuroSign className="text-sm mr-1" /> {opp.salary}
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white text-gray-900 flex items-center justify-center transform -rotate-45 group-hover:rotate-0 transition-transform duration-500 hover:bg-blue-500 hover:text-white">
                      <FaArrowRight />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Opportunities;
