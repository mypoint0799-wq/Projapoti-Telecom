import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface MobileFrameProps {
  isSimulatorActive: boolean;
  children: React.ReactNode;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({ isSimulatorActive, children }) => {
  if (!isSimulatorActive) {
    return <div className="w-full min-h-screen bg-[#0A0A0C]">{children}</div>;
  }

  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <div className="w-full min-h-screen bg-[#08080A] py-6 px-2 sm:px-4 flex justify-center items-center overflow-x-hidden">
      {/* Mobile Device Frame */}
      <div className="relative w-full max-w-[430px] h-[880px] bg-[#0A0A0C] rounded-[52px] p-3 shadow-[0_0_60px_rgba(99,102,241,0.25)] border-4 border-zinc-800 flex flex-col transition-all">
        
        {/* Hardware Buttons Simulation */}
        <div className="absolute -left-[10px] top-28 w-[6px] h-10 bg-zinc-700 rounded-l-md"></div>
        <div className="absolute -left-[10px] top-42 w-[6px] h-12 bg-zinc-700 rounded-l-md"></div>
        <div className="absolute -right-[10px] top-32 w-[6px] h-16 bg-zinc-700 rounded-r-md"></div>

        {/* Screen Inner */}
        <div className="relative w-full h-full bg-[#0A0A0C] rounded-[42px] overflow-hidden flex flex-col border border-white/10">
          
          {/* Status Bar */}
          <div className="w-full h-11 bg-[#0F0F12]/90 backdrop-blur-md px-6 flex justify-between items-center z-50 text-slate-200 text-xs font-semibold select-none border-b border-white/10">
            <span>{currentTime}</span>

            {/* Dynamic Island Notch */}
            <div className="w-28 h-6 bg-black rounded-full flex items-center justify-end px-2 space-x-1 shadow-inner border border-white/10">
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-800 border border-zinc-700"></div>
              <div className="w-2 h-2 rounded-full bg-indigo-500/60"></div>
            </div>

            <div className="flex items-center space-x-1.5 text-slate-300">
              <Signal className="w-3.5 h-3.5" />
              <span className="text-[10px] font-extrabold text-indigo-400">5G</span>
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4 text-emerald-400" />
            </div>
          </div>

          {/* App Scroll Area inside simulator */}
          <div className="flex-1 overflow-y-auto custom-scrollbar pb-6 bg-[#0A0A0C]">
            {children}
          </div>

          {/* Home Indicator */}
          <div className="w-full h-5 bg-[#0F0F12]/95 backdrop-blur-md flex items-center justify-center border-t border-white/10">
            <div className="w-32 h-1 bg-zinc-600 rounded-full"></div>
          </div>

        </div>
      </div>
    </div>
  );
};
