import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaUserMd, FaHandshake, FaShieldAlt, FaClock, FaHeart, FaStar, FaArrowRight, FaCheck, FaPlay } from 'react-icons/fa';
import VideoModal from '../components/UI/VideoModal';

const Employers = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState('');

  const openVideo = (url: string) => {
    setCurrentVideo(url);
    setIsModalOpen(true);
  };

  const benefits = [
    {
      icon: FaShieldAlt,
      title: '100% Discreet & Professional',
      description: 'We offer an extremely affordable and high-quality HR solution. Your reputation is our priority.',
      color: 'blue'
    },
    {
      icon: FaClock,
      title: 'Flexible Solutions',
      description: 'We adapt our approaches to your changing needs. From temporary staffing to permanent placements.',
      color: 'teal'
    },
    {
      icon: FaHeart,
      title: 'Our Philosophy',
      description: 'Success is when candidates and employers feel comfortable and safe. We live our goodwill.',
      color: 'red'
    },
    {
      icon: FaStar,
      title: 'Uncompromised Quality',
      description: 'We recognize that our performance comes down to the quality and experience of our staff.',
      color: 'amber'
    }
  ];

  const services = [
    'Specialist Doctors', 'Registered Nurses', 'Midwives', 'Theatre Technicians', 
    'ICU Support Staff', 'Mental Health Workers', 'Lifestyle Assistants', 'Domestic Assistants'
  ];

  const videos = [
    {
      id: 1,
      title: "Our Vetting Process",
      thumbnail: "https://images.unsplash.com/photo-1576091160550-217358c7e618?q=80&w=2070&auto=format&fit=crop",
      duration: "2:45",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder
    },
    {
      id: 2,
      title: "Client Success Stories",
      thumbnail: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?q=80&w=2076&auto=format&fit=crop",
      duration: "3:30",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder
    },
    {
      id: 3,
      title: "Why Choose GPN?",
      thumbnail: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?q=80&w=2070&auto=format&fit=crop",
      duration: "1:50",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder
    }
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen bg-slate-50 pt-32 pb-20">
      <VideoModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        videoUrl={currentVideo} 
      />

      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-slate-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="relative rounded-3xl overflow-hidden mb-24 shadow-2xl h-[500px] group">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop" 
              alt="Healthcare Partnership" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-transparent"></div>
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
                  FOR EMPLOYERS
                </span>
                <span className="flex items-center gap-2 py-1 px-3 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-sm font-semibold tracking-wider backdrop-blur-md">
                  <FaHandshake /> TRUSTED PARTNER
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 leading-tight">
                Partner for <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">Excellence</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl leading-relaxed mb-10">
                Gesundheit Personal Netz places nursing, care, and healthcare support staff in metropolitan and rural acute healthcare settings.
              </p>
              
              <button className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg hover:shadow-white/20 flex items-center gap-3">
                Find Talent Now <FaArrowRight />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">Why Choose Us?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer tailored solutions to suit your needs and budget, whether you receive a government-funded Home Care Package or are seeking a private arrangement.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-${benefit.color}-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-500`}></div>
                
                <div className={`w-16 h-16 rounded-2xl bg-${benefit.color}-100 flex items-center justify-center text-${benefit.color}-600 text-3xl mb-8 relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors relative z-10">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed relative z-10">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Staffing Solutions */}
        <div className="bg-slate-900 rounded-3xl shadow-2xl overflow-hidden mb-32 relative">
          <div className="absolute inset-0 opacity-20">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-12 lg:p-20 relative z-10 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-white mb-6">
                Comprehensive <span className="text-blue-400">Staffing Solutions</span>
              </h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                We provide a range of services to complement our community and acute care offerings. If you are in need of specialized staff, we have professionals available to start immediately.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3 text-gray-200"
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-xs">
                      <FaCheck />
                    </div>
                    {service}
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 rounded-full filter blur-[100px] opacity-20 animate-pulse"></div>
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop" 
                alt="Medical Team" 
                className="rounded-2xl shadow-2xl border border-white/10 relative z-10"
              />
            </div>
          </div>
        </div>

        {/* Video Gallery Section */}
        <div className="mb-32">
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6"
          >
            <div className="max-w-2xl">
              <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-2 block">Corporate Insights</span>
              <h2 className="text-4xl font-display font-bold text-gray-900">See Us in Action</h2>
            </div>
            <p className="text-gray-600 max-w-md text-right md:text-left">
              Discover how we operate, hear from our satisfied clients, and understand our commitment to excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer aspect-video"
                onClick={() => openVideo(video.url)}
              >
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300"></div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white text-xl group-hover:scale-110 group-hover:bg-white group-hover:text-blue-600 transition-all duration-300 shadow-xl">
                    <FaPlay className="ml-1" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-white font-bold text-lg mb-1">{video.title}</h3>
                  <span className="text-gray-300 text-sm flex items-center gap-2">
                    <FaClock className="text-xs" /> {video.duration}
                  </span>
                </div>
              </motion.div>
            ))}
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
            Ready to enhance your team?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold text-lg hover:bg-slate-800 transition-all shadow-lg hover:shadow-slate-900/30 w-full sm:w-auto">
              Contact for Staffing
            </button>
            <button className="px-10 py-4 bg-white text-gray-700 border border-gray-200 rounded-full font-bold text-lg hover:bg-gray-50 transition-all w-full sm:w-auto">
              View Our Process
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Employers;
