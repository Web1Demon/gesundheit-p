import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-300 btn-hover-lift inline-flex items-center justify-center';
  
  const variants = {
    primary: 'bg-gradient-to-r from-medical-blue-500 to-healing-teal-500 text-white hover:shadow-xl',
    secondary: 'bg-warm-gold-500 text-white hover:bg-warm-gold-600 hover:shadow-xl',
    outline: 'border-2 border-medical-blue-500 text-medical-blue-500 hover:bg-medical-blue-500 hover:text-white',
    ghost: 'text-medical-blue-500 hover:bg-medical-blue-50',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
};

export default Button;
