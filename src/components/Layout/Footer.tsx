import { Link } from 'react-router-dom';
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'The Process', path: '/process' },
      { name: 'Employers', path: '/employers' },
      { name: 'FAQ', path: '/faq' },
    ],
    resources: [
      { name: 'Jobs', path: '/jobs' },
      { name: 'Contact', path: '/contact' },
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
    ],
  };

  const socialLinks = [
    { icon: FaFacebookF, url: 'https://facebook.com', label: 'Facebook' },
    { icon: FaLinkedinIn, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FaInstagram, url: 'https://instagram.com', label: 'Instagram' },
    { icon: FaTwitter, url: 'https://twitter.com', label: 'Twitter' },
  ];

  return (
    <footer className="bg-gradient-to-br from-medical-blue-900 via-medical-blue-800 to-healing-teal-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-display font-bold"
            >
              Gesundheit <span className="text-warm-gold-500">PN</span>
            </motion.h3>
            <p className="text-gray-300 leading-relaxed">
              Your trusted partner for healthcare careers in Germany. We connect talented professionals with excellent opportunities.
            </p>
            <div className="flex space-x-4 pt-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 bg-white/10 hover:bg-warm-gold-500 rounded-full flex items-center justify-center transition-colors duration-300"
                >
                  <social.icon className="text-lg" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-warm-gold-500">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-white transition-colors duration-300 inline-block hover:translate-x-1 transform"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-warm-gold-500">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-white transition-colors duration-300 inline-block hover:translate-x-1 transform"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-warm-gold-500">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-warm-gold-500 mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  Germany
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-warm-gold-500 flex-shrink-0" />
                <a
                  href="mailto:info@gesundheit-pn.de"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  info@gesundheit-pn.de
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhone className="text-warm-gold-500 flex-shrink-0" />
                <a
                  href="tel:+49123456789"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  +49 123 456 789
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-semibold mb-3">Subscribe to Our Newsletter</h4>
            <p className="text-gray-300 mb-6">
              Get the latest job opportunities and healthcare news delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-warm-gold-500 transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-warm-gold-500 hover:bg-warm-gold-600 rounded-lg font-semibold transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-400">
          <p>
            © {currentYear} Gesundheit Personal Netz. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
