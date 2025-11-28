import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaCheckCircle, FaGraduationCap, FaBriefcase, FaArrowRight } from 'react-icons/fa';
import { useTranslation, Trans } from 'react-i18next';

const HowItWorks = () => {
  const { t } = useTranslation();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const steps = [
    {
      id: 1,
      icon: FaCheckCircle,
      title: t('home.howItWorks.steps.0.title'),
      subtitle: t('home.howItWorks.steps.0.subtitle'),
      description: t('home.howItWorks.steps.0.description'),
      details: t('home.howItWorks.steps.0.details', { returnObjects: true }) as string[],
      color: 'from-blue-500 to-cyan-400'
    },
    {
      id: 2,
      icon: FaGraduationCap,
      title: t('home.howItWorks.steps.1.title'),
      subtitle: t('home.howItWorks.steps.1.subtitle'),
      description: t('home.howItWorks.steps.1.description'),
      details: t('home.howItWorks.steps.1.details', { returnObjects: true }) as string[],
      color: 'from-teal-500 to-emerald-400'
    },
    {
      id: 3,
      icon: FaBriefcase,
      title: t('home.howItWorks.steps.2.title'),
      subtitle: t('home.howItWorks.steps.2.subtitle'),
      description: t('home.howItWorks.steps.2.description'),
      details: t('home.howItWorks.steps.2.details', { returnObjects: true }) as string[],
      color: 'from-orange-500 to-amber-400'
    }
  ];

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden bg-slate-900 text-white">
      {/* Premium Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(10,77,146,0.2),transparent_70%)]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        {/* Animated Light Beams */}
        <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-transparent via-blue-500/20 to-transparent blur-sm animate-pulse"></div>
        <div className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-transparent via-teal-500/20 to-transparent blur-sm animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div 
          style={{ opacity }}
          className="text-center mb-24"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold tracking-wider mb-4">
            {t('home.howItWorks.badge')}
          </span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
            <Trans i18nKey="home.howItWorks.title" components={{ 1: <span className="text-blue-500" /> }} />
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t('home.howItWorks.subtitle')}
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-800 -translate-y-1/2 hidden lg:block">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-500 via-teal-500 to-orange-500"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.3, duration: 0.8 }}
                className="relative group"
              >
                {/* Step Number */}
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-8xl font-bold text-white/5 select-none group-hover:text-white/10 transition-colors duration-500">
                  0{step.id}
                </div>

                {/* Card */}
                <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-blue-500/20">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white text-2xl shadow-lg mb-8 group-hover:scale-110 transition-transform duration-500 relative z-10`}>
                    <step.icon />
                  </div>

                  <h4 className="text-blue-400 font-medium tracking-wider text-sm mb-2">{step.subtitle}</h4>
                  <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                    {step.description}
                  </p>

                  {/* Details List */}
                  <ul className="space-y-3 border-t border-white/10 pt-6">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${step.color} mr-3`}></div>
                        {detail}
                      </li>
                    ))}
                  </ul>

                  {/* Hover Glow */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                </div>

                {/* Connector Dot (Desktop) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gray-900 border-2 border-gray-700 rounded-full z-20 hidden lg:block group-hover:border-white group-hover:scale-150 transition-all duration-300">
                  <div className={`w-full h-full rounded-full bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 mt-20"
        >
          <button className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            {t('home.howItWorks.cta.start')}
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <a href="/process" className="group inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300">
            {t('home.howItWorks.cta.view')}
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <FaArrowRight className="text-sm -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
