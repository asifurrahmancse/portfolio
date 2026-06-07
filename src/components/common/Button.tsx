'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'glass';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  ...props
}) => {
  let baseStyles = "px-6 py-3 rounded-full font-bold text-sm tracking-wide transition-all shadow-md focus:outline-none flex items-center justify-center gap-2 cursor-pointer";
  let variantStyles = "";

  switch (variant) {
    case 'primary':
      variantStyles = "bg-accent text-white hover:bg-opacity-90 shadow-accent/20";
      break;
    case 'secondary':
      variantStyles = "bg-white text-black hover:bg-gray-100 shadow-gray-200/50";
      break;
    case 'outline':
      variantStyles = "border-2 border-accent text-accent hover:bg-accent/10 bg-transparent";
      break;
    case 'glass':
      variantStyles = "glass text-foreground hover:bg-accent/20 border border-card-border hover:border-accent/40 shadow-black/10";
      break;
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
