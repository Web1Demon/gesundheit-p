import { motion } from 'framer-motion';
import { FaShieldAlt, FaBriefcase, FaAward, FaHandshake, FaGraduationCap, FaHeart, FaUserMd, FaHospitalUser } from 'react-icons/fa';
import { useTranslation, Trans } from 'react-i18next';

const About = () => {
  const { t } = useTranslation();

  const benefits = [
    {
      icon: FaShieldAlt,
      title: t('home.about.benefits.0.title'),
      description: t('home.about.benefits.0.description'),
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: FaBriefcase,
      title: t('home.about.benefits.1.title'),
      description: t('home.about.benefits.1.description'),
      color: 'from-teal-500 to-emerald-400'
    },
    {
      icon: FaAward,
      title: t('home.about.benefits.2.title'),
      description: t('home.about.benefits.2.description'),
      color: 'from-orange-500 to-amber-400'
    },
    {
      icon: FaHandshake,
      title: t('home.about.benefits.3.title'),
      description: t('home.about.benefits.3.description'),
      color: 'from-indigo-500 to-purple-400'
    },
    {
      icon: FaGraduationCap,
      title: t('home.about.benefits.4.title'),
      description: t('home.about.benefits.4.description'),
      color: 'from-pink-500 to-rose-400'
    },
    {
      icon: FaHeart,
      title: t('home.about.benefits.5.title'),
      description: t('home.about.benefits.5.description'),
      color: 'from-red-500 to-orange-400'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="relative py-24 overflow-hidden bg-slate-50">
      {/* Background Patterns */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#0A4D92_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-healing-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-medical-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold text-medical-blue-600 bg-medical-blue-50 rounded-full border border-medical-blue-100">
              {t('home.about.badge')}
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gray-900 leading-tight">
              <Trans i18nKey="home.about.title" components={{ 1: <span className="gradient-text" /> }} />
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {t('home.about.description')}
            </p>
            
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center text-medical-blue-600">
                  <FaUserMd className="text-2xl" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{t('home.about.cards.professionals.title')}</p>
                  <p className="text-sm text-gray-500">{t('home.about.cards.professionals.subtitle')}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center text-healing-teal-600">
                  <FaHospitalUser className="text-2xl" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{t('home.about.cards.employers.title')}</p>
                  <p className="text-sm text-gray-500">{t('home.about.cards.employers.subtitle')}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                  <p className="text-4xl font-bold text-medical-blue-600 mb-1">500+</p>
                  <p className="text-sm text-gray-500 font-medium">{t('home.about.stats.placements')}</p>
                </div>
                <div className="bg-medical-blue-600 p-6 rounded-2xl shadow-lg text-white">
                  <p className="text-4xl font-bold mb-1">98%</p>
                  <p className="text-sm text-blue-100 font-medium">{t('home.about.stats.retention')}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-healing-teal-500 p-6 rounded-2xl shadow-lg text-white">
                  <p className="text-4xl font-bold mb-1">50+</p>
                  <p className="text-sm text-teal-100 font-medium">{t('home.about.stats.partners')}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                  <p className="text-4xl font-bold text-warm-gold-500 mb-1">24/7</p>
                  <p className="text-sm text-gray-500 font-medium">{t('home.about.stats.support')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${benefit.color} opacity-10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500`}></div>
              
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                <benefit.icon className="text-2xl" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-medical-blue-600 transition-colors">
                {benefit.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
              
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
