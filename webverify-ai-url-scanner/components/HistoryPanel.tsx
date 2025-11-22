import React from 'react';
import { ScanHistoryItem, ThreatLevel } from '../types';

interface HistoryPanelProps {
  history: ScanHistoryItem[];
  onSelect: (item: ScanHistoryItem) => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect }) => {
  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mt-12">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-400">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Recent Scans
      </h3>
      <div className="bg-slate-900/50 border border-slate-800 rounded-lg overflow-hidden backdrop-blur-sm">
        {history.map((item) => (
          <div 
            key={item.id} 
            onClick={() => onSelect(item)}
            className="flex items-center justify-between p-4 border-b border-slate-800 hover:bg-slate-800/80 cursor-pointer transition-colors group"
          >
            <div className="flex items-center gap-4 overflow-hidden">
              <div className={`w-2 h-2 rounded-full shrink-0 ${
                item.threatLevel === ThreatLevel.SAFE ? 'bg-cyber-success' :
                item.threatLevel === ThreatLevel.MALICIOUS ? 'bg-cyber-danger' : 'bg-cyber-warning'
              }`} />
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm text-slate-200 font-mono truncate max-w-xs md:max-w-md group-hover:text-cyber-primary transition-colors">
                  {item.url}
                </span>
                <span className="text-xs text-slate-500">
                  {new Date(item.timestamp).toLocaleTimeString()} - Score: {item.trustScore}
                </span>
              </div>
            </div>
            <div className="text-xs text-slate-400 group-hover:translate-x-1 transition-transform">
              View Report &rarr;
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};