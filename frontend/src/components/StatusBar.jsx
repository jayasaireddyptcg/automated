import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export const StatusBar = ({ show, status, message }) => {
  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={cn(
        'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-[0.8rem] border mb-3',
        status === 'info' && 'bg-sky-light border-sky-mid text-teal',
        status === 'success' && 'bg-success-bg border-success-border text-success',
        status === 'error' && 'bg-error-bg border-error-border text-error'
      )}
    >
      <div className={cn(
        'w-1.5 h-1.5 rounded-full flex-shrink-0',
        status === 'info' && 'bg-teal animate-blink',
        status === 'success' && 'bg-success',
        status === 'error' && 'bg-error'
      )} />
      <span>{message}</span>
    </motion.div>
  );
};
