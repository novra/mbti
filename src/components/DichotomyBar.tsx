import { DimensionBreakdown } from '../types';

interface DichotomyBarProps {
  labelLeft: string;
  charLeft: string;
  descLeft: string;
  labelRight: string;
  charRight: string;
  descRight: string;
  footerLeft: string;
  footerRight: string;
  breakdown: DimensionBreakdown;
  activeColor?: string; // fallback
}

export default function DichotomyBar({
  labelLeft,
  charLeft,
  descLeft,
  labelRight,
  charRight,
  descRight,
  footerLeft,
  footerRight,
  breakdown,
}: DichotomyBarProps) {
  const { percentageA, percentageB, dominant } = breakdown;

  return (
    <div className="p-4 rounded-2xl border border-slate-100 bg-white shadow-xs flex flex-col gap-3">
      {/* Header labels */}
      <div className="flex justify-between items-baseline">
        <div className="flex flex-col">
          <span className={`text-[11px] font-bold uppercase tracking-widest text-slate-400 ${dominant === charLeft ? 'text-indigo-600 font-bold' : ''}`}>
            {labelLeft} ({charLeft})
          </span>
          <span className="text-slate-400 text-[10px] mt-0.5 max-w-[140px] leading-tight sm:max-w-xs">{descLeft}</span>
        </div>
        
        <div className="text-right flex flex-col items-end">
          <span className={`text-[11px] font-bold uppercase tracking-widest text-slate-400 ${dominant === charRight ? 'text-indigo-600 font-bold' : ''}`}>
            {labelRight} ({charRight})
          </span>
          <span className="text-slate-400 text-[10px] mt-0.5 max-w-[140px] leading-tight sm:max-w-xs text-right">{descRight}</span>
        </div>
      </div>

      {/* Visual Slider Bar */}
      <div className="relative h-6 bg-slate-100 rounded-full overflow-hidden flex items-stretch border border-slate-150">
        {/* Left segment */}
        <div 
          className="transition-all duration-1000 ease-out bg-slate-100" 
          style={{ width: `${percentageA}%` }}
        />
        {/* Right segment */}
        <div 
          className="transition-all duration-1000 ease-out bg-slate-100" 
          style={{ width: `${percentageB}%` }}
        />

        {/* Dynamic center dividing threshold */}
        <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-white z-10" />

        {/* Active Fill/Overlay based on dominant character */}
        <div 
          className="absolute inset-y-0 transition-all duration-1000 ease-out rounded-full bg-indigo-500 border-r-2 border-white z-0"
          style={{
            left: dominant === charLeft ? 0 : 'auto',
            right: dominant === charRight ? 0 : 'auto',
            width: dominant === charLeft ? `${percentageA}%` : `${percentageB}%`,
          }}
        />

        {/* Balanced percentage values on the bar itself */}
        <div className="absolute inset-0 flex justify-between items-center px-4 pointer-events-none font-mono text-xs font-bold leading-none select-none z-20">
          <span className={dominant === charLeft ? "text-white" : "text-slate-400"}>
            {percentageA}%
          </span>
          <span className={dominant === charRight ? "text-white" : "text-slate-400"}>
            {percentageB}%
          </span>
        </div>
      </div>

      {/* Explanation Footer badge */}
      <div className="flex justify-between items-center text-[10px] text-slate-500 font-semibold px-1 uppercase tracking-wider">
        <span className={dominant === charLeft ? 'text-indigo-600 font-bold' : 'opacity-60 text-slate-400'}>
          {footerLeft}
        </span>
        <span className="text-[9px] text-slate-300 font-mono">VS</span>
        <span className={dominant === charRight ? 'text-indigo-600 font-bold' : 'opacity-60 text-slate-400'}>
          {footerRight}
        </span>
      </div>
    </div>
  );
}
