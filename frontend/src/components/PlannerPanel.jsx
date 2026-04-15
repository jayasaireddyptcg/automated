import React from 'react';
import { motion } from 'framer-motion';
import { CheckSquare } from 'lucide-react';

export const PlannerPanel = ({ show, plan }) => {
  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      className="bg-white border border-sky-mid rounded-2xl overflow-hidden mb-3 shadow-card"
    >
      <div className="px-4 py-2.5 bg-sky-light border-b border-sky flex items-center gap-2 flex-wrap">
        <div className="w-[18px] h-[18px] rounded-md bg-teal grid place-items-center flex-shrink-0">
          <CheckSquare className="w-2 h-2 stroke-white" strokeWidth={2} />
        </div>
        <h3 className="font-mono text-[0.6rem] font-semibold uppercase tracking-wide text-navy">
          Planner Output
        </h3>
      </div>
      <div className="p-4">
        <pre className="font-mono text-[0.71rem] leading-[1.78] whitespace-pre-wrap text-navy bg-beige border border-beige-dark rounded-lg p-3 max-h-[14rem] overflow-y-auto custom-scrollbar">
          {plan || 'Generating plan...'}
        </pre>
      </div>
    </motion.div>
  );
};
