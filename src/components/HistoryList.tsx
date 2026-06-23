import { QuizAttempt } from '../types';
import { PROFILES } from '../data';
import { RotateCcw, Calendar, Trash2 } from 'lucide-react';

interface HistoryListProps {
  history: QuizAttempt[];
  onSelectAttempt: (attempt: QuizAttempt) => void;
  onClearHistory: () => void;
}

export default function HistoryList({ history, onSelectAttempt, onClearHistory }: HistoryListProps) {
  if (history.length === 0) {
    return (
      <div className="text-center py-8 px-4 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
        <p className="text-slate-500 text-sm">No previous attempts stored. Your completed tests will be saved here on your browser.</p>
      </div>
    );
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-xs font-bold tracking-wider uppercase text-slate-400 flex items-center gap-1.5 font-mono">
          <RotateCcw size={12} className="text-indigo-505" />
          Assessment History ({history.length})
        </h3>
        <button
          onClick={onClearHistory}
          className="text-slate-400 hover:text-rose-600 transition-colors text-xs flex items-center gap-1 font-medium cursor-pointer"
          title="Clear all local history"
        >
          <Trash2 size={12} />
          <span>Clear History</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
        {history.map((attempt) => {
          const profile = PROFILES[attempt.type];
          return (
            <div
              key={attempt.id}
              onClick={() => onSelectAttempt(attempt)}
              className="group text-left p-4 rounded-2xl border border-slate-200 bg-white hover:border-indigo-500 hover:shadow-md hover:shadow-indigo-100/40 transition-all duration-200 cursor-pointer flex flex-col gap-2"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-lg border border-indigo-100">
                    {attempt.type}
                  </span>
                  <span className="text-xs font-semibold text-slate-850 truncate max-w-[140px] sm:max-w-none">
                    {profile?.title || 'Unknown Type'}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                  <Calendar size={10} />
                  {formatDate(attempt.timestamp)}
                </span>
              </div>

              {/* Minimized percentages */}
              <div className="grid grid-cols-4 gap-1.5 mt-1 text-[10px] font-mono text-slate-500">
                <div className="flex justify-between border-r border-slate-100 pr-1.5">
                  <span className="font-medium text-slate-400">E-I</span>
                  <span className="font-bold text-slate-700">{attempt.scores.EI}%</span>
                </div>
                <div className="flex justify-between border-r border-slate-100 px-1.5">
                  <span className="font-medium text-slate-400">S-N</span>
                  <span className="font-bold text-slate-700">{attempt.scores.SN}%</span>
                </div>
                <div className="flex justify-between border-r border-slate-100 px-1.5">
                  <span className="font-medium text-slate-400">T-F</span>
                  <span className="font-bold text-slate-700">{attempt.scores.TF}%</span>
                </div>
                <div className="flex justify-between pl-1.5">
                  <span className="font-medium text-slate-400">J-P</span>
                  <span className="font-bold text-slate-700">{attempt.scores.JP}%</span>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 group-hover:text-indigo-600 transition-colors mt-1 font-medium flex items-center justify-end gap-1">
                <span>Detailed Analysis</span>
                <span className="transform group-hover:translate-x-0.5 transition-transform">→</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
