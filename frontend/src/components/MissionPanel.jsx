import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Play, Square } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { cn } from '../lib/utils';

export const MissionPanel = ({ 
  formData, 
  onFormChange, 
  onRun, 
  onStop, 
  isRunning, 
  demos,
  onDemoClick 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-beige border border-teal rounded-2xl overflow-hidden mb-4 shadow-elegant"
    >
      <div className="px-4 py-3 bg-beige-dark border-b border-beige-dark flex items-center gap-2 flex-wrap">
        <div className="w-5 h-5 rounded-md bg-navy grid place-items-center flex-shrink-0">
          <Layers className="w-2.5 h-2.5 stroke-white" strokeWidth={2} />
        </div>
        <h2 className="font-mono text-[0.62rem] font-semibold uppercase tracking-wider text-teal">
          Mission
        </h2>
      </div>
      
      <div className="p-4 flex flex-col gap-3.5">
        {/* Target URL */}
        <div>
          <Label htmlFor="url" className="font-mono text-[0.62rem] font-semibold uppercase tracking-wide text-navy mb-1.5 block">
            Target URL
          </Label>
          <Input
            id="url"
            type="text"
            value={formData.url}
            onChange={(e) => onFormChange('url', e.target.value)}
            placeholder="https://mail.google.com/ · https://youtube.com · leave blank for search tasks"
            className="bg-white border-sky-mid focus:border-teal focus:ring-teal/15"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                document.getElementById('goal')?.focus();
              }
            }}
          />
        </div>

        {/* Goal */}
        <div>
          <Label htmlFor="goal" className="font-mono text-[0.62rem] font-semibold uppercase tracking-wide text-navy mb-1.5 block">
            Goal — what should happen?
          </Label>
          <Textarea
            id="goal"
            value={formData.goal}
            onChange={(e) => onFormChange('goal', e.target.value)}
            placeholder="• Compose email to alice@company.com, subject 'Hello', body 'Nice to meet you'\n• Search YouTube for 'React tutorial 2024' and list top 5 videos\n• Open Hacker News and summarize the top 10 stories\n• Log in and scrape the first page of results"
            rows={4}
            className="bg-white border-sky-mid focus:border-teal focus:ring-teal/15 resize-y min-h-[76px]"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                onRun();
              }
            }}
          />
        </div>

        {/* Credentials & Wait Time */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_minmax(7.5rem,9.9rem)] gap-2.5">
          <div>
            <Label htmlFor="creds" className="font-mono text-[0.62rem] font-semibold uppercase tracking-wide text-navy mb-1.5 block">
              Credentials <span className="font-normal lowercase tracking-normal text-teal text-[0.59rem]">(kept private)</span>
            </Label>
            <Textarea
              id="creds"
              value={formData.credentials}
              onChange={(e) => onFormChange('credentials', e.target.value)}
              placeholder="email: you@gmail.com\npassword: yourpassword"
              rows={2}
              className="bg-white border-sky-mid focus:border-teal focus:ring-teal/15 resize-y"
            />
          </div>
          <div>
            <Label htmlFor="wait" className="font-mono text-[0.62rem] font-semibold uppercase tracking-wide text-navy mb-1.5 block">
              Manual login wait <span className="font-normal lowercase tracking-normal text-teal text-[0.59rem]">(sec)</span>
            </Label>
            <Input
              id="wait"
              type="number"
              min="0"
              max="600"
              value={formData.manualWait}
              onChange={(e) => onFormChange('manualWait', e.target.value)}
              placeholder="e.g. 90"
              className="bg-white border-sky-mid focus:border-teal focus:ring-teal/15"
            />
          </div>
        </div>

        {/* Run/Stop Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            onClick={onRun}
            disabled={isRunning}
            className={cn(
              'flex items-center gap-2 bg-navy text-white px-5 py-2.5 rounded-lg',
              'font-medium text-[0.86rem] shadow-[0_3px_14px_rgba(47,65,86,0.25),inset_0_1px_0_rgba(255,255,255,0.08)]',
              'hover:bg-teal transition-all active:scale-[0.98]',
              'disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none'
            )}
          >
            {isRunning ? (
              <>
                <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin-slow" />
                Running...
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current" />
                Run Agents
              </>
            )}
          </Button>
          
          {isRunning && (
            <Button
              onClick={onStop}
              variant="outline"
              className="flex items-center gap-1.5 border-[1.5px] border-teal text-teal hover:bg-teal/8"
            >
              <Square className="w-[11px] h-[11px] fill-current" />
              Stop
            </Button>
          )}
          
          <span className="font-mono text-[0.64rem] text-teal/60 ml-1">
            <kbd className="inline-block px-1.5 py-0.5 border border-sky-mid rounded bg-sky-light font-mono text-[0.61rem] text-teal">Ctrl</kbd>
            +
            <kbd className="inline-block px-1.5 py-0.5 border border-sky-mid rounded bg-sky-light font-mono text-[0.61rem] text-teal">↵</kbd>
          </span>
        </div>

        {/* Demo Chips */}
        {demos.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[0.62rem] text-teal/60 flex-shrink-0">Demos →</span>
            {demos.map((demo, idx) => (
              <button
                key={idx}
                onClick={() => onDemoClick(demo)}
                className="font-mono text-[0.6rem] px-2.5 py-1 rounded-full border border-teal bg-beige text-navy hover:border-navy hover:bg-sky transition-all"
              >
                {demo}
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};
