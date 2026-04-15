import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

export const LogsPanel = ({ show, logs }) => {
  const [filter, setFilter] = useState('all');

  if (!show) return null;

  const filterLogs = () => {
    if (filter === 'all') return logs;
    if (filter === 'browser') return logs.filter(l => l.message.includes('[BROWSER]'));
    if (filter === 'error') return logs.filter(l => l.level === 'ERROR' || l.level === 'WARNING');
    return logs;
  };

  const getLogClass = (log) => {
    if (log.message.includes('[BROWSER]')) return 'text-teal';
    if (log.level === 'WARNING') return 'text-warning';
    if (log.level === 'ERROR') return 'text-error';
    return 'text-navy';
  };

  const formatTime = (date) => {
    const h = String(date.getHours()).padStart(2, '0');
    const m = String(date.getMinutes()).padStart(2, '0');
    const s = String(date.getSeconds()).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const filteredLogs = filterLogs();

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      className="bg-white border border-sky-mid rounded-2xl overflow-hidden mb-3 shadow-card"
    >
      <div className="px-4 py-2.5 bg-sky-light border-b border-sky flex items-center gap-2 flex-wrap">
        <div className="w-[18px] h-[18px] rounded-md bg-teal grid place-items-center flex-shrink-0">
          <FileText className="w-2 h-2 stroke-white" strokeWidth={2} />
        </div>
        <h3 className="font-mono text-[0.6rem] font-semibold uppercase tracking-wide text-navy flex-1">
          Browser Logs
        </h3>
        <div className="flex gap-0.5">
          {['all', 'browser', 'error'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'font-mono text-[0.58rem] px-2 py-0.5 rounded-full border transition-all capitalize',
                filter === f 
                  ? 'bg-navy border-navy text-white' 
                  : 'bg-transparent border-border text-teal hover:bg-navy/5'
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="p-4 pt-2.5">
        <pre className="bg-beige border border-beige-dark rounded-lg p-3 font-mono text-[0.67rem] leading-[1.65] max-h-[18.75rem] overflow-y-auto custom-scrollbar whitespace-pre-wrap break-words">
          {filteredLogs.length === 0 ? (
            <span className="text-teal/60 italic">Playwright + agent logs stream here…</span>
          ) : (
            filteredLogs.map((log, idx) => (
              <div key={idx} className="block py-0.5">
                <span className="text-teal/60 mr-1.5">{formatTime(log.timestamp)}</span>
                <span className={getLogClass(log)}>{log.message}</span>
              </div>
            ))
          )}
        </pre>
      </div>
    </motion.div>
  );
};
