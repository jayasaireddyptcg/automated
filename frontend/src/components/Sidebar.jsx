import React from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { cn } from '../lib/utils';

export const Sidebar = ({ isOpen, onClose, pipeline, history, currentTask, onSelectHistory, cdnStatus }) => {
  const getPipeStatus = (stage) => {
    const p = pipeline.find(s => s.id === stage);
    return p ? p.status : 'waiting';
  };

  const pipeStages = [
    { id: 'planner', num: '01', name: 'Planner', desc: 'Drafts step-by-step plan' },
    { id: 'executor', num: '02', name: 'Executor', desc: 'Runs tools in browser' },
    { id: 'recovery', num: '03', name: 'Recovery', desc: 'Auto-retries on errors' }
  ];

  const pipelineVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.3 }
    })
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-navy/40 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className={cn(
          'fixed lg:sticky top-0 left-0 h-screen w-[min(19.5rem,calc(100vw-2.5rem))] max-w-full',
          'bg-sky border-r border-sky-mid z-50 lg:z-auto',
          'flex flex-col overflow-hidden',
          'lg:!transform-none'
        )}
      >
        {/* Header */}
        <div className="flex-shrink-0 p-[18px_16px_14px] border-b-2 border-navy bg-navy">
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="w-8 h-8 rounded-lg bg-white shadow-md grid place-items-center">
              <Layers className="w-[15px] h-[15px] stroke-navy" strokeWidth={2} />
            </div>
            <h1 className="font-serif text-lg text-white">
              Browser<em className="text-sky-light">Agent</em>
            </h1>
          </div>
          <div className="flex items-center gap-1.5 text-[0.67rem] font-mono text-sky-light/75">
            <div className={cn(
              'w-1.5 h-1.5 rounded-full',
              cdnStatus === 'online' ? 'bg-[#6DD9A0] animate-blink' : 'bg-sky-mid/40'
            )} />
            <span>{cdnStatus === 'online' ? 'server online' : 'connecting…'}</span>
          </div>
        </div>

        {/* Pipeline Section */}
        <div className="flex-shrink-0 px-4 pt-3 pb-1.5 font-mono text-[0.57rem] tracking-wider uppercase text-teal bg-sky">
          Pipeline
        </div>
        <div className="flex-shrink-0 px-2.5 pb-1.5 bg-sky">
          {pipeStages.map((stage, i) => {
            const status = getPipeStatus(stage.id);
            return (
              <motion.div
                key={stage.id}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={pipelineVariants}
                className={cn(
                  'flex items-center gap-2 px-2 py-1.5 rounded-lg transition-all duration-200',
                  status === 'active' && 'bg-navy relative',
                  status === 'waiting' && 'hover:bg-white/20'
                )}
              >
                {status === 'active' && (
                  <div className="absolute left-0 top-[20%] bottom-[20%] w-0.5 rounded-r bg-sky" />
                )}
                <div className={cn(
                  'w-[18px] h-[18px] rounded-md grid place-items-center text-[0.55rem] font-mono transition-all',
                  status === 'waiting' && 'bg-navy/10 text-teal',
                  status === 'active' && 'bg-white/20 text-white',
                  status === 'done' && 'bg-success/15 text-success',
                  status === 'fail' && 'bg-error/12 text-error'
                )}>
                  {stage.num}
                </div>
                <div className="flex-1">
                  <div className={cn(
                    'text-[0.8rem] font-medium transition-colors',
                    status === 'waiting' && 'text-navy',
                    status === 'active' && 'text-white',
                    status === 'done' && 'text-success',
                    status === 'fail' && 'text-error'
                  )}>
                    {stage.name}
                  </div>
                  <div className={cn(
                    'text-[0.65rem] mt-0.5 leading-tight',
                    status === 'active' ? 'text-sky-light' : 'text-teal'
                  )}>
                    {stage.desc}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* History Section */}
        <div className="flex-shrink-0 px-4 pt-3 pb-1.5 font-mono text-[0.57rem] tracking-wider uppercase text-teal bg-sky">
          Task History
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar px-2.5 pb-2.5 bg-sky">
          {history.length === 0 ? (
            <div className="p-4 text-center text-[0.72rem] text-teal/60 italic">
              No tasks yet
            </div>
          ) : (
            history.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => { onSelectHistory(item); onClose(); }}
                className={cn(
                  'p-2 mb-0.5 rounded-lg cursor-pointer transition-all border',
                  'bg-white/50 border-transparent hover:bg-white hover:border-sky-mid',
                  currentTask === item && 'bg-white border-navy'
                )}
              >
                <div className="font-mono text-[0.59rem] text-navy font-medium truncate mb-0.5">
                  {item.url || item.goal || 'Task'}
                </div>
                <div className="text-[0.72rem] text-teal truncate">
                  {item.goal || item.url || 'Browser task'}
                </div>
                <div className="mt-1">
                  <span className={cn(
                    'inline-flex items-center font-mono text-[0.55rem] px-1.5 py-0.5 rounded-full border',
                    item.status === 'success' && 'bg-success-bg text-success border-success-border',
                    item.status === 'error' && 'bg-error-bg text-error border-error-border',
                    item.status === 'running' && 'bg-sky-light text-navy border-sky-mid'
                  )}>
                    {item.status === 'success' ? 'success' : item.status === 'error' ? 'failed' : 'running'}
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.aside>
    </>
  );
};
