import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/UI/Button';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaUserMd, FaHospital } from 'react-icons/fa';

const Contact = () => {
  const containerRef = useRef(null);
  const [formState, setFormState] = useState({
    name: '',
    surname: '',
    email: '',
    subject: 'Registration',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert('Thank you for your message. We will get back to you shortly.');
    setFormState({
      name: '',
      surname: '',
      email: '',
      subject: 'Registration',
      message: ''
    });
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-medical-blue-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=2071&auto=format&fit=crop" 
            alt="Contact Us" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-medical-blue-900/90 to-healing-teal-900/80" />
        </div>
        
        <div className="container-custom relative z-10 text-center text-white pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-healing-teal-300 text-sm font-semibold tracking-wider mb-6">
              GET IN TOUCH
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Contact <span className="text-warm-gold-500">Us</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
              We’re dedicated to bringing success to German public healthcare and life-changing possibilities to doctors, nurses and dentists around the world.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container-custom py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Contact Info */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="space-y-12"
          >
            <div>
              <h2 className="text-3xl font-display font-bold text-medical-blue-900 mb-8">
                How can we help?
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-medical-blue-50 rounded-lg flex items-center justify-center text-medical-blue-600 mb-4">
                    <FaUserMd size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Job Seekers?</h3>
                  <p className="text-gray-600 mb-4 text-sm">Register if you are interested in a medical career in Germany.</p>
                  <a href="/registration-page" className="text-healing-teal-600 font-semibold hover:text-healing-teal-700 inline-flex items-center">
                    Register Here &rarr;
                  </a>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-warm-gold-50 rounded-lg flex items-center justify-center text-warm-gold-600 mb-4">
                    <FaHospital size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Employer?</h3>
                  <p className="text-gray-600 mb-4 text-sm">Write us today and we will assist you with your needs.</p>
                  <a href="mailto:info.global@gesundheit-pn.de" className="text-healing-teal-600 font-semibold hover:text-healing-teal-700 inline-flex items-center">
                    Contact Us &rarr;
                  </a>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-medical-blue-600 flex-shrink-0">
                    <FaPhone />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Phone</h4>
                    <p className="text-gray-600">030 3977 2948</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-medical-blue-600 flex-shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Email</h4>
                    <p className="text-gray-600">info.global@gesundheit-pn.de</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-medical-blue-600 flex-shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Main Office</h4>
                    <p className="text-gray-600">Kurfürstendamm 11, 10719 Berlin</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-medical-blue-600 flex-shrink-0">
                    <FaClock />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Hours</h4>
                    <p className="text-gray-600">Monday-Friday: 8am – 5pm</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100"
          >
            <h3 className="text-2xl font-display font-bold text-medical-blue-900 mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-healing-teal-500 focus:border-transparent outline-none transition-all"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="surname" className="block text-sm font-medium text-gray-700 mb-2">Surname</label>
                  <input
                    type="text"
                    id="surname"
                    name="surname"
                    value={formState.surname}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-healing-teal-500 focus:border-transparent outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-healing-teal-500 focus:border-transparent outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <select
                  id="subject"
                  name="subject"
                  value={formState.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-healing-teal-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="Registration">Registration</option>
                  <option value="Language Course">Language Course</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-healing-teal-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="How can we help you?"
                />
              </div>

              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
