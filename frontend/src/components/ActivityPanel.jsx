import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { cn } from '../lib/utils';

const NAV_TOOLS = ['open_url', 'search_google', 'search_youtube', 'get_current_url', 'switch_to_latest_tab'];

export const ActivityPanel = ({ show, activities, toolCount }) => {
  if (!show) return null;

  const getActivityType = (activity) => {
    if (activity.type === 'think') return 'think';
    if (activity.type === 'tool' && NAV_TOOLS.includes(activity.name)) return 'nav';
    return 'tool';
  };

  const getActivityLabel = (activity) => {
    const type = getActivityType(activity);
    if (type === 'think') return 'THINK';
    if (type === 'nav') return 'NAV';
    return 'TOOL';
  };

  const formatTime = (date) => {
    const h = String(date.getHours()).padStart(2, '0');
    const m = String(date.getMinutes()).padStart(2, '0');
    const s = String(date.getSeconds()).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      className="bg-white border border-sky-mid rounded-2xl overflow-hidden mb-3 shadow-card"
    >
      <div className="px-4 py-2.5 bg-sky-light border-b border-sky flex items-center gap-2 flex-wrap">
        <div className="w-[18px] h-[18px] rounded-md bg-teal grid place-items-center flex-shrink-0">
          <Activity className="w-2 h-2 stroke-white" strokeWidth={2} />
        </div>
        <h3 className="font-mono text-[0.6rem] font-semibold uppercase tracking-wide text-navy">
          Live Executor Stream
        </h3>
        {toolCount > 0 && (
          <span className="ml-auto font-mono text-[0.58rem] text-teal/60">
            {toolCount} calls
          </span>
        )}
      </div>
      <div className="px-4 py-1.5">
        <div className="max-h-[15rem] overflow-y-auto custom-scrollbar">
          {activities.length === 0 ? (
            <div className="py-4 text-center text-[0.72rem] text-teal/60 italic">
              Waiting for execution...
            </div>
          ) : (
            activities.map((activity, idx) => {
              const type = getActivityType(activity);
              const label = getActivityLabel(activity);
              
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-[40px_auto_minmax(0,1fr)] sm:grid-cols-[40px_auto_minmax(0,1fr)] gap-1.5 sm:gap-2 py-1.5 border-b border-sky-light last:border-b-0 font-mono text-[0.67rem] leading-relaxed"
                >
                  <span className="text-teal/60 text-[0.58rem]">
                    {formatTime(activity.timestamp)}
                  </span>
                  <span className={cn(
                    'text-[0.55rem] font-semibold tracking-wider px-1.5 py-0.5 rounded border h-fit whitespace-nowrap',
                    type === 'tool' && 'bg-teal/12 text-teal border-teal/22',
                    type === 'think' && 'bg-sky-light text-teal/60 border-sky-mid',
                    type === 'nav' && 'bg-[#6BA88C]/12 text-[#4A8A72] border-[#6BA88C]/22'
                  )}>
                    {label}
                  </span>
                  <div className="text-teal break-all col-span-1 sm:col-span-1">
                    {activity.type === 'tool' ? (
                      <span className="text-navy">
                        <span className="font-medium">{activity.name}</span>
                        ({activity.args && activity.args.length > 160 
                          ? activity.args.slice(0, 160) + '…' 
                          : activity.args})
                      </span>
                    ) : (
                      <span>
                        {activity.text && activity.text.length > 240 
                          ? activity.text.slice(0, 240) + '…' 
                          : activity.text}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </motion.div>
  );
};
