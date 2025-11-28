import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Button from '../components/UI/Button';
import { FaUserMd, FaHandHoldingHeart, FaUsers, FaEnvelope } from 'react-icons/fa';
import { useTranslation, Trans } from 'react-i18next';

const About = () => {
  const { t } = useTranslation();
  const containerRef = useRef(null);
  useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1576091160550-217358c7e618?q=80&w=2070&auto=format&fit=crop" 
            alt="Medical Team" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-medical-blue-900/90 to-medical-blue-800/80 mix-blend-multiply" />
        </div>
        
        <div className="container-custom relative z-10 text-center text-white pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-healing-teal-300 text-sm font-semibold tracking-wider mb-6">
              {t('aboutPage.hero.badge')}
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
              <Trans i18nKey="aboutPage.hero.title" components={{ 1: <span className="text-warm-gold-500" /> }} />
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
              {t('aboutPage.hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container-custom py-24">
        {/* Who We Are */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32"
        >
          <div>
            <h2 className="text-4xl font-display font-bold text-medical-blue-900 mb-6">
              {t('aboutPage.whoWeAre.title')}
            </h2>
            <div className="w-20 h-1.5 bg-healing-teal-500 rounded-full mb-8" />
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {t('aboutPage.whoWeAre.p1')}
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              {t('aboutPage.whoWeAre.p2')}
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-medical-blue-100 to-healing-teal-100 rounded-2xl transform rotate-3" />
            <img 
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2070&auto=format&fit=crop" 
              alt="Healthcare Professional" 
              className="relative rounded-xl shadow-xl w-full h-auto object-cover"
            />
          </div>
        </motion.div>

        {/* Our Services */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-32"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-medical-blue-900 mb-4">{t('aboutPage.services.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              {t('aboutPage.services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: FaUserMd,
                title: t('aboutPage.services.cards.0.title'),
                desc: t('aboutPage.services.cards.0.desc')
              },
              {
                icon: FaHandHoldingHeart,
                title: t('aboutPage.services.cards.1.title'),
                desc: t('aboutPage.services.cards.1.desc')
              },
              {
                icon: FaUsers,
                title: t('aboutPage.services.cards.2.title'),
                desc: t('aboutPage.services.cards.2.desc')
              }
            ].map((service, index) => (
              <motion.div 
                key={index}
                variants={fadeIn}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-14 h-14 bg-medical-blue-50 rounded-xl flex items-center justify-center text-medical-blue-600 mb-6">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="bg-medical-blue-900 rounded-3xl overflow-hidden relative mb-32"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-healing-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-warm-gold-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 p-12 md:p-20 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-8">{t('aboutPage.team.title')}</h2>
            <p className="text-gray-200 text-lg leading-relaxed max-w-4xl mx-auto mb-10">
              {t('aboutPage.team.description')}
            </p>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="w-16 h-16 bg-warm-gold-100 rounded-full flex items-center justify-center text-warm-gold-600 mx-auto mb-6">
            <FaEnvelope size={30} />
          </div>
          <h2 className="text-4xl font-display font-bold text-medical-blue-900 mb-6">
            {t('aboutPage.cta.title')}
          </h2>
          <p className="text-gray-600 text-lg mb-10">
            {t('aboutPage.cta.description')}
          </p>
          <Button size="lg" onClick={() => window.location.href = 'mailto:info@gesundheit-pn.de'}>
            {t('aboutPage.cta.button')}
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
