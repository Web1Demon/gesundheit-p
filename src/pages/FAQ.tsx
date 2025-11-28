import { useRef } from 'react';
import { motion } from 'framer-motion';
import Accordion from '../components/UI/Accordion';
import { FaSearch } from 'react-icons/fa';
import { useTranslation, Trans } from 'react-i18next';

const FAQ = () => {
  const { t } = useTranslation();
  const containerRef = useRef(null);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const faqData = {
    registration: [
      {
        question: t('faqPage.questions.registration.0.q'),
        answer: (
          <div className="space-y-4">
            <p>{t('faqPage.questions.registration.0.a.intro')}</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>{t('faqPage.questions.registration.0.a.l1')}</li>
              <li>{t('faqPage.questions.registration.0.a.l2')}</li>
              <li>
                <Trans i18nKey="faqPage.questions.registration.0.a.l3" components={{ 1: <a href="mailto:non.eu.medicine@gesundheit-pn.de" className="text-medical-blue-600 hover:underline" /> }} />
              </li>
            </ul>
          </div>
        )
      },
      {
        question: t('faqPage.questions.registration.1.q'),
        answer: (
          <div className="space-y-4">
            <p><Trans i18nKey="faqPage.questions.registration.1.a.p1" components={{ 0: <strong /> }} /></p>
            <p><Trans i18nKey="faqPage.questions.registration.1.a.p2" components={{ 0: <strong /> }} /></p>
            <p><Trans i18nKey="faqPage.questions.registration.1.a.p3" components={{ 0: <strong /> }} /></p>
            <p><Trans i18nKey="faqPage.questions.registration.1.a.p4" components={{ 0: <strong /> }} /></p>
          </div>
        )
      },
      {
        question: t('faqPage.questions.registration.2.q'),
        answer: (
          <div className="space-y-2">
            <p>{t('faqPage.questions.registration.2.a.intro')}</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>{t('faqPage.questions.registration.2.a.l1')}</li>
              <li>{t('faqPage.questions.registration.2.a.l2')}</li>
              <li>{t('faqPage.questions.registration.2.a.l3')}</li>
            </ol>
          </div>
        )
      },
      {
        question: t('faqPage.questions.registration.3.q'),
        answer: t('faqPage.questions.registration.3.a')
      }
    ],
    language: [
      {
        question: t('faqPage.questions.language.0.q'),
        answer: t('faqPage.questions.language.0.a')
      },
      {
        question: t('faqPage.questions.language.1.q'),
        answer: t('faqPage.questions.language.1.a')
      },
      {
        question: t('faqPage.questions.language.2.q'),
        answer: (
          <div className="space-y-2">
            <p>{t('faqPage.questions.language.2.a.p1')}</p>
            <p>{t('faqPage.questions.language.2.a.p2')}</p>
          </div>
        )
      },
      {
        question: t('faqPage.questions.language.3.q'),
        answer: t('faqPage.questions.language.3.a')
      }
    ],
    relocation: [
      {
        question: t('faqPage.questions.relocation.0.q'),
        answer: t('faqPage.questions.relocation.0.a')
      },
      {
        question: t('faqPage.questions.relocation.1.q'),
        answer: t('faqPage.questions.relocation.1.a')
      },
      {
        question: t('faqPage.questions.relocation.2.q'),
        answer: t('faqPage.questions.relocation.2.a')
      }
    ]
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-medical-blue-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-medical-blue-900 via-medical-blue-800 to-healing-teal-900 opacity-90" />
        </div>
        
        <div className="container-custom relative z-10 text-center text-white pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-healing-teal-300 text-sm font-semibold tracking-wider mb-6">
              {t('faqPage.hero.badge')}
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              <Trans i18nKey="faqPage.hero.title" components={{ 1: <span className="text-warm-gold-500" /> }} />
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed mb-10">
              {t('faqPage.hero.subtitle')}
            </p>

            {/* Search Bar (Visual Only) */}
            <div className="max-w-xl mx-auto relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-11 pr-4 py-4 rounded-full border-none bg-white/10 backdrop-blur-md text-white placeholder-gray-300 focus:ring-2 focus:ring-healing-teal-500 focus:bg-white/20 transition-all"
                placeholder={t('faqPage.hero.searchPlaceholder')}
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container-custom py-20">
        <div className="max-w-4xl mx-auto space-y-16">
          
          {/* Registration Section */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-lg bg-medical-blue-100 flex items-center justify-center text-medical-blue-600 font-bold text-xl">01</div>
              <h2 className="text-3xl font-display font-bold text-medical-blue-900">{t('faqPage.sections.registration')}</h2>
            </div>
            <div className="space-y-4">
              {faqData.registration.map((item, index) => (
                <Accordion key={index} title={item.question}>
                  {item.answer}
                </Accordion>
              ))}
            </div>
          </motion.div>

          {/* Language Course Section */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-lg bg-healing-teal-100 flex items-center justify-center text-healing-teal-600 font-bold text-xl">02</div>
              <h2 className="text-3xl font-display font-bold text-medical-blue-900">{t('faqPage.sections.language')}</h2>
            </div>
            <div className="space-y-4">
              {faqData.language.map((item, index) => (
                <Accordion key={index} title={item.question}>
                  {item.answer}
                </Accordion>
              ))}
            </div>
          </motion.div>

          {/* Relocation Section */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-lg bg-warm-gold-100 flex items-center justify-center text-warm-gold-600 font-bold text-xl">03</div>
              <h2 className="text-3xl font-display font-bold text-medical-blue-900">{t('faqPage.sections.relocation')}</h2>
            </div>
            <div className="space-y-4">
              {faqData.relocation.map((item, index) => (
                <Accordion key={index} title={item.question}>
                  {item.answer}
                </Accordion>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default FAQ;
