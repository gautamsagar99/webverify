import React from 'react';
import { AnalysisResult, ThreatLevel } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface ReportCardProps {
  result: AnalysisResult;
  onReset: () => void;
}

export const ReportCard: React.FC<ReportCardProps> = ({ result, onReset }) => {
  const isSafe = result.threatLevel === ThreatLevel.SAFE;
  const isMalicious = result.threatLevel === ThreatLevel.MALICIOUS;
  
  const statusColor = isSafe 
    ? 'text-cyber-success' 
    : isMalicious 
      ? 'text-cyber-danger' 
      : 'text-cyber-warning';
  
  const borderColor = isSafe 
    ? 'border-cyber-success' 
    : isMalicious 
      ? 'border-cyber-danger' 
      : 'border-cyber-warning';

  const gaugeData = [
    { name: 'Score', value: result.trustScore },
    { name: 'Risk', value: 100 - result.trustScore },
  ];
  const gaugeColors = isSafe ? ['#10b981', '#1e293b'] : isMalicious ? ['#ef4444', '#1e293b'] : ['#f59e0b', '#1e293b'];

  return (
    <div className="w-full max-w-4xl mx-auto glass-panel rounded-xl p-6 md:p-8 animate-fade-in-up mt-4 shadow-2xl shadow-black/50 relative overflow-hidden">
       {/* Scan Line Animation Effect - purely decorative */}
       <div className="absolute inset-0 pointer-events-none overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-10 animate-[scan_3s_ease-in-out_1]"></div>
       </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Column: Score & Verdict */}
        <div className="flex-1 flex flex-col items-center justify-center border-r border-slate-700/50 pr-0 md:pr-8">
          <div className="relative w-48 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gaugeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  startAngle={180}
                  endAngle={0}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {gaugeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={gaugeColors[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-8">
              <span className="text-4xl font-bold text-white">{result.trustScore}</span>
              <span className="text-xs text-slate-400 uppercase tracking-widest">Trust Score</span>
            </div>
          </div>
          
          <div className={`text-2xl font-bold tracking-wider mt-4 ${statusColor}`}>
            {result.threatLevel}
          </div>
          <p className="text-slate-400 text-sm text-center mt-2">{result.summary}</p>
        </div>

        {/* Right Column: Details */}
        <div className="flex-[2] space-y-6">
          <div>
            <h3 className="text-sm font-mono text-slate-500 uppercase tracking-wider mb-3">Target URL</h3>
            <div className="bg-black/40 p-3 rounded border border-slate-700 font-mono text-sm text-slate-300 break-all">
              {result.url}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-mono text-slate-500 uppercase tracking-wider mb-3">Key Indicators</h3>
            <ul className="space-y-2">
              {result.indicators.map((indicator, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-200">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mt-0.5 text-cyber-primary shrink-0">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {indicator}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
             <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                <div className="text-xs text-slate-500 uppercase">Typosquatting Risk</div>
                <div className={`font-semibold ${result.technicalDetails.typosquattingLikelihood === 'High' ? 'text-red-400' : 'text-slate-200'}`}>
                  {result.technicalDetails.typosquattingLikelihood}
                </div>
             </div>
             <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                <div className="text-xs text-slate-500 uppercase">Structure</div>
                <div className="font-semibold text-slate-200">
                  {result.technicalDetails.isIpAddress ? 'Raw IP Address' : 'Domain Name'}
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-700 flex justify-end">
         <button 
            onClick={onReset}
            className="text-sm text-slate-400 hover:text-white flex items-center gap-2 transition-colors"
         >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
            </svg>
            Analyze Another URL
         </button>
      </div>
    </div>
  );
};