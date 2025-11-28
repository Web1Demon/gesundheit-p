import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaFileAlt, FaVideo, FaUserCheck, FaPlaneDeparture, FaLanguage, FaEuroSign, FaPassport, FaCheck } from 'react-icons/fa';

const Process = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const phases = [
    {
      id: 'registration',
      title: 'The Foundation',
      subtitle: 'Registration & Assessment',
      color: 'blue',
      steps: [
        {
          icon: FaFileAlt,
          title: 'Register With Us',
          description: 'Submit your CV in English and complete our professional questionnaire. We immediately start matching your profile with suitable positions.',
          details: ['Confidential handling', 'Profile analysis', 'Immediate matching']
        },
        {
          icon: FaVideo,
          title: 'GPN Interview',
          description: 'An online meeting to understand your expectations, motivation, and professional experience. We clarify the process and answer all your questions.',
          details: ['Expectation setting', 'Process overview', 'Family support discussion']
        },
        {
          icon: FaUserCheck,
          title: 'Reference Check',
          description: 'We contact two of your references (superiors or tutors) to verify your expertise as a specialist doctor, dentist, or nurse.',
          details: ['Verification of skills', 'Professional history', 'Quality assurance']
        },
        {
          icon: FaPlaneDeparture,
          title: 'Employer Interview & Study Tour',
          description: 'Selected candidates are invited for a 2-3 day study tour in Germany. Meet your future employer, see the clinic, and explore the city.',
          details: ['Flight & Hotel covered', 'Meet the team', 'City exploration'],
          highlight: true
        }
      ]
    },
    {
      id: 'language',
      title: 'The Bridge',
      subtitle: 'Language Mastery',
      color: 'teal',
      steps: [
        {
          icon: FaLanguage,
          title: 'Intensive Course',
          description: '17-20 weeks of online intensive training. Reach B1 level from home, then complete B2 in Germany.',
          details: ['Online platform', 'Flexible schedule', 'Medical terminology']
        },
        {
          icon: FaEuroSign,
          title: 'Financial Support',
          description: 'Receive a monthly allowance during your course. We invest in your success before you even start working.',
          details: ['€800+ for Doctors', '€600+ for Nurses', 'Course fees sponsored']
        }
      ]
    },
    {
      id: 'employment',
      title: 'The Destination',
      subtitle: 'Employment & Relocation',
      color: 'orange',
      steps: [
        {
          icon: FaPassport,
          title: 'Visa & Recognition',
          description: 'Full support for non-EU citizens. We handle the recognition of your degree and specialist title.',
          details: ['Degree recognition', 'Visa processing', 'Work permit']
        },
        {
          icon: FaCheck,
          title: 'Start Your Career',
          description: 'Begin your new life in Germany with a secure contract, accommodation support, and a welcoming community.',
          details: ['Integration support', 'Housing assistance', 'Community network']
        }
      ]
    }
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen bg-slate-50 pt-32 pb-20">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-600 text-sm font-semibold tracking-wider mb-4">
            YOUR ROADMAP
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-gray-900 mb-6">
            The Path to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Germany</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A transparent, fully supported journey from your home country to your dream career in German healthcare.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 -translate-x-1/2">
            <motion.div 
              style={{ scaleY: scrollYProgress }}
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 via-teal-500 to-orange-500 origin-top"
            />
          </div>

          {phases.map((phase, phaseIndex) => (
            <div key={phase.id} className="mb-32 last:mb-0">
              {/* Phase Header */}
              <div className="flex items-center justify-start md:justify-center mb-16 relative">
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-4 border-gray-300 z-20"></div>
                <div className="ml-20 md:ml-0 bg-white/80 backdrop-blur-md px-8 py-3 rounded-full border border-gray-200 shadow-sm z-10">
                  <span className={`text-${phase.color}-600 font-bold uppercase tracking-wider text-sm`}>
                    Phase 0{phaseIndex + 1}
                  </span>
                  <span className="mx-3 text-gray-300">|</span>
                  <span className="font-display font-bold text-gray-900">{phase.title}</span>
                </div>
              </div>

              <div className="space-y-12">
                {phase.steps.map((step, stepIndex) => (
                  <motion.div
                    key={stepIndex}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                      stepIndex % 2 === 0 ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Content Side */}
                    <div className="flex-1 w-full pl-20 md:pl-0">
                      <div className={`bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 relative group ${
                        step.highlight ? 'ring-2 ring-blue-500 ring-offset-4' : ''
                      }`}>
                        {step.highlight && (
                          <div className="absolute -top-3 -right-3 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                            HIGHLIGHT
                          </div>
                        )}
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                          {step.description}
                        </p>
                        <ul className="space-y-2">
                          {step.details.map((detail, i) => (
                            <li key={i} className="flex items-center text-sm text-gray-500">
                              <div className={`w-1.5 h-1.5 rounded-full bg-${phase.color}-500 mr-2`}></div>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Timeline Node */}
                    <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-white border-4 border-gray-100 shadow-md flex items-center justify-center z-20 group">
                      <div className={`w-12 h-12 rounded-full bg-${phase.color}-50 flex items-center justify-center text-${phase.color}-500 text-xl group-hover:scale-110 transition-transform duration-300`}>
                        <step.icon />
                      </div>
                    </div>

                    {/* Empty Side for Balance */}
                    <div className="flex-1 hidden md:block"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-32"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Ready to start your journey?</h2>
          <button className="px-10 py-4 bg-medical-blue-600 text-white rounded-full font-bold text-lg hover:bg-medical-blue-700 transition-all shadow-lg hover:shadow-blue-500/30">
            Apply Now - It's Free
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Process;
