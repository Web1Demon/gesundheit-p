import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaUserNurse, FaStethoscope, FaProcedures, FaHeartbeat, FaSyringe, FaBrain, FaArrowRight, FaClock, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';
import { useTranslation, Trans } from 'react-i18next';

const Jobs = () => {
  const { t } = useTranslation();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });


  const categoriesData = t('jobsPage.categories.items', { returnObjects: true }) as Array<{
    title: string;
    description: string;
    tags: string[];
  }>;

  const categoryIcons = [FaUserNurse, FaStethoscope, FaSyringe, FaProcedures, FaHeartbeat, FaBrain];
  const categoryImages = [
    'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=1000&auto=format&fit=crop'
  ];
  const categoryColors = ['blue', 'teal', 'orange', 'red', 'indigo', 'purple'];

  const categories = categoriesData.map((cat, index) => ({
    ...cat,
    id: `category-${index}`,
    icon: categoryIcons[index],
    image: categoryImages[index],
    color: categoryColors[index]
  }));

  const [activeModel, setActiveModel] = useState<'full' | 'part'>('full');

  return (
    <div ref={containerRef} className="relative min-h-screen bg-slate-50 pt-32 pb-20">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="relative rounded-3xl overflow-hidden mb-24 shadow-2xl h-[500px] group">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=2091&auto=format&fit=crop" 
              alt="Medical Careers" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-medical-blue-900/95 via-medical-blue-900/80 to-transparent"></div>
          </div>
          
          <div className="absolute inset-0 flex items-center p-12 md:p-20">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold tracking-wider backdrop-blur-md">
                  {t('jobsPage.hero.badge')}
                </span>
                <span className="flex items-center gap-2 py-1 px-3 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-sm font-semibold tracking-wider backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  {t('jobsPage.hero.badgeHiring')}
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 leading-tight">
                <Trans i18nKey="jobsPage.hero.title">
                  Find Your Place in <span className="block text-healing-teal-400">German Healthcare</span>
                </Trans>
              </h1>
              <p className="text-xl text-gray-200 max-w-2xl leading-relaxed mb-10">
                {t('jobsPage.hero.subtitle')}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Job Categories Grid */}
        <div className="mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">{t('jobsPage.categories.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('jobsPage.categories.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 h-[400px] flex flex-col"
              >
                {/* Image Background (Revealed on Hover) */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
                  <img src={cat.image} alt={cat.title} className="w-full h-full object-cover" />
                </div>

                <div className="p-8 flex-1 flex flex-col relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-${cat.color}-50 flex items-center justify-center text-${cat.color}-600 text-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                    <cat.icon />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-medical-blue-600 transition-colors">
                    {cat.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {cat.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-600 border border-gray-200">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <button className="w-full py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold group-hover:bg-medical-blue-600 group-hover:text-white group-hover:border-transparent transition-all duration-300 flex items-center justify-center gap-2">
                      {t('jobsPage.categories.viewDetails')} <FaArrowRight className="text-sm opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Work Models Section */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 lg:p-20 bg-slate-900 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
              
              <h2 className="text-4xl font-display font-bold mb-8">{t('jobsPage.workModels.title')}</h2>
              <p className="text-gray-400 mb-12 text-lg leading-relaxed">
                {t('jobsPage.workModels.subtitle')}
              </p>

              <div className="space-y-4">
                <button 
                  onClick={() => setActiveModel('full')}
                  className={`w-full p-6 rounded-xl text-left transition-all duration-300 border ${
                    activeModel === 'full' 
                      ? 'bg-white/10 border-blue-500 shadow-lg shadow-blue-900/20' 
                      : 'bg-transparent border-white/10 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold flex items-center gap-3">
                      <FaClock className="text-blue-400" /> {t('jobsPage.workModels.fullTime.title')}
                    </h3>
                    {activeModel === 'full' && <FaCheckCircle className="text-blue-500" />}
                  </div>
                  <p className="text-sm text-gray-400 pl-8">{t('jobsPage.workModels.fullTime.description')}</p>
                </button>

                <button 
                  onClick={() => setActiveModel('part')}
                  className={`w-full p-6 rounded-xl text-left transition-all duration-300 border ${
                    activeModel === 'part' 
                      ? 'bg-white/10 border-teal-500 shadow-lg shadow-teal-900/20' 
                      : 'bg-transparent border-white/10 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold flex items-center gap-3">
                      <FaCalendarAlt className="text-teal-400" /> {t('jobsPage.workModels.partTime.title')}
                    </h3>
                    {activeModel === 'part' && <FaCheckCircle className="text-teal-500" />}
                  </div>
                  <p className="text-sm text-gray-400 pl-8">{t('jobsPage.workModels.partTime.description')}</p>
                </button>
              </div>
            </div>

            <div className="relative h-[500px] lg:h-auto">
              <motion.div
                key={activeModel}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <img 
                  src={activeModel === 'full' 
                    ? "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2000&auto=format&fit=crop"
                    : "https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=2000&auto=format&fit=crop"
                  }
                  alt={activeModel === 'full' ? "Full Time Work" : "Part Time Work"}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent lg:bg-gradient-to-l"></div>
                
                <div className="absolute bottom-0 left-0 p-12 text-white">
                  <h3 className="text-3xl font-bold mb-2">
                    {activeModel === 'full' ? 'Accelerate Your Career' : 'Balance Your Life'}
                  </h3>
                  <p className="text-gray-200">
                    {activeModel === 'full' 
                      ? 'Direct access to Germany’s best employers with comprehensive support.' 
                      : 'Access the best part-time jobs in German healthcare.'}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-8">
            Ready to Take the Next Step?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-10 py-4 bg-medical-blue-600 text-white rounded-full font-bold text-lg hover:bg-medical-blue-700 transition-all shadow-lg hover:shadow-blue-500/30 w-full sm:w-auto">
              Register Now
            </button>
            <button className="px-10 py-4 bg-white text-gray-700 border border-gray-200 rounded-full font-bold text-lg hover:bg-gray-50 transition-all w-full sm:w-auto">
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Jobs;
