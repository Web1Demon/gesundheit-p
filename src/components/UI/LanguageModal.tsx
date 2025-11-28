import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGlobe, FaTimes, FaCheck } from 'react-icons/fa';
import Button from './Button';

const LanguageModal = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [detectedLang, setDetectedLang] = useState('');

  useEffect(() => {
    const browserLang = navigator.language.split('-')[0];
    const supportedLangs = ['de', 'nl', 'fr', 'it', 'es'];
    
    // Check if browser language is supported and we haven't asked before
    if (supportedLangs.includes(browserLang) && !localStorage.getItem('languageConfirmed')) {
      setDetectedLang(browserLang);
      setIsOpen(true);
    }
  }, [i18n.language]);

  const handleConfirm = () => {
    i18n.changeLanguage(detectedLang);
    localStorage.setItem('languageConfirmed', 'true');
    setIsOpen(false);
  };

  const handleReject = () => {
    i18n.changeLanguage('en'); // Revert to English or keep current
    localStorage.setItem('languageConfirmed', 'true');
    setIsOpen(false);
  };

  const getLangName = (code: string) => {
    const names: Record<string, string> = {
      de: 'German',
      nl: 'Dutch',
      fr: 'French',
      it: 'Italian',
      es: 'Spanish',
      en: 'English'
    };
    return names[code] || code;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-8 right-8 z-50 bg-white rounded-2xl shadow-2xl p-6 max-w-sm border border-gray-100"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-medical-blue-50 flex items-center justify-center text-medical-blue-600">
                <FaGlobe size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Language Detected</h3>
                <p className="text-sm text-gray-500">We detected your region.</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
              <FaTimes />
            </button>
          </div>
          
          <p className="text-gray-600 mb-6">
            Would you like to browse the site in <strong>{getLangName(detectedLang)}</strong>?
          </p>

          <div className="flex gap-3">
            <Button variant="primary" size="sm" onClick={handleConfirm} className="flex-1">
              <FaCheck className="mr-2" /> Yes, switch
            </Button>
            <Button variant="ghost" size="sm" onClick={handleReject} className="flex-1">
              No, keep English
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LanguageModal;
