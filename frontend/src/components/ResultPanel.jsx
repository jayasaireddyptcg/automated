import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Copy, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

export const ResultPanel = ({ show, result, onRetry }) => {
  if (!show) return null;

  const handleCopy = () => {
    if (result?.answer) {
      navigator.clipboard.writeText(result.answer);
      toast.success('Copied to clipboard!');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      className="bg-white border border-sky-mid rounded-2xl overflow-hidden mb-3 shadow-card"
    >
      <div className="px-4 py-2.5 bg-sky-light border-b border-sky flex items-center gap-2 flex-wrap">
        <div className="w-[18px] h-[18px] rounded-md bg-teal grid place-items-center flex-shrink-0">
          <CheckCircle2 className="w-2 h-2 stroke-white" strokeWidth={2} />
        </div>
        <h3 className="font-mono text-[0.6rem] font-semibold uppercase tracking-wide text-navy flex-1">
          Final Result
        </h3>
        <span className={cn(
          'font-mono text-[0.6rem] font-semibold px-2 py-0.5 rounded-full border ml-auto',
          result?.status === 'success' 
            ? 'bg-success-bg text-success border-success-border'
            : 'bg-error-bg text-error border-error-border'
        )}>
          {result?.status === 'success' ? 'Success' : 'Failed'}
        </span>
        <Button
          onClick={handleCopy}
          variant="outline"
          size="sm"
          className="font-mono text-[0.57rem] px-2 py-1 h-auto border-border text-teal hover:border-navy hover:text-navy"
        >
          <Copy className="w-3 h-3 mr-1" />
          Copy
        </Button>
      </div>
      <div className="p-4">
        <pre className="text-[0.84rem] leading-[1.72] bg-beige border border-beige-dark rounded-lg p-3.5 whitespace-pre-wrap break-words text-navy">
          {result?.answer || 'No result yet...'}
        </pre>
        
        {result?.status !== 'success' && (
          <div className="mt-2.5 flex items-center gap-2 flex-wrap">
            <Button
              onClick={onRetry}
              variant="outline"
              className="border-[1.5px] border-teal text-teal hover:bg-sky-light font-semibold text-[0.78rem]"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              Retry
            </Button>
            <span className="text-[0.72rem] text-teal">
              Adjust goal or credentials above, then retry.
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
