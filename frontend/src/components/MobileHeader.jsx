import React from 'react';
import { Menu } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

export const MobileHeader = ({ onMenuClick, cdnStatus }) => {
  return (
    <header className="lg:hidden sticky top-0 z-30 flex items-center gap-2.5 px-3 py-2.5 bg-navy text-white border-b border-white/20">
      <Button
        variant="ghost"
        size="icon"
        onClick={onMenuClick}
        className="w-10 h-10 rounded-lg bg-white/12 hover:bg-white/20 text-white flex-shrink-0"
      >
        <Menu className="w-[18px] h-[18px]" />
      </Button>
      <div className="flex-1 font-serif text-[1.05rem] min-w-0">
        Browser<em className="text-sky-light">Agent</em>
      </div>
      <div className="flex items-center gap-1.5 text-[0.62rem] font-mono text-sky-light/85 flex-shrink-0 max-w-[38%]">
        <div className={cn(
          'w-1.5 h-1.5 rounded-full flex-shrink-0',
          cdnStatus === 'online' ? 'bg-[#6DD9A0] animate-blink' : 'bg-sky-mid/40'
        )} />
        <span className="truncate">{cdnStatus === 'online' ? 'online' : 'connecting…'}</span>
      </div>
    </header>
  );
};
