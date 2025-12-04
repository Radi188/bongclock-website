'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ReactNode } from 'react';

interface AnimatedButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export const AnimatedButton = ({ 
  children, 
  href, 
  onClick,
  className = '',
  variant = 'primary',
  disabled = false
}: AnimatedButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-colors';
  const variantStyles = {
    primary: 'bg-primary text-white hover:bg-[#003366] dark:bg-primary dark:hover:bg-[#003366]',
    secondary: 'border-2 border-secondary text-secondary hover:bg-secondary hover:text-white dark:border-secondary dark:text-secondary dark:hover:bg-secondary dark:hover:text-white'
  };

  const buttonContent = (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variantStyles[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );

  if (href) {
    // Use Next.js Link for internal routes, anchor for external/hash links
    if (href.startsWith('http') || href.startsWith('#')) {
      return (
        <motion.a
          href={href}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        >
          {children}
        </motion.a>
      );
    }
    
    return (
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Link
          href={href}
          className={`${baseStyles} ${variantStyles[variant]} ${className}`}
          onClick={onClick}
        >
          {children}
        </Link>
      </motion.div>
    );
  }

  return buttonContent;
};

