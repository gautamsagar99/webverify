import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between py-6 px-4 md:px-8 border-b border-slate-800 bg-cyber-dark/90 backdrop-blur sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="relative w-8 h-8">
          <div className="absolute inset-0 bg-cyber-primary rounded-full blur opacity-50 animate-pulse"></div>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white relative z-10">
            <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          WebVerify<span className="text-cyber-primary">AI</span>
        </h1>
      </div>
      <div className="flex items-center gap-2 text-xs md:text-sm text-slate-400 font-mono">
        <span className="w-2 h-2 rounded-full bg-cyber-success animate-pulse"></span>
        SYSTEM ONLINE
      </div>
    </header>
  );
};