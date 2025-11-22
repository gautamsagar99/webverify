import React, { useState, useEffect } from 'react';

interface ScannerInputProps {
  onScan: (url: string) => void;
  isScanning: boolean;
  initialUrl?: string;
}

export const ScannerInput: React.FC<ScannerInputProps> = ({ onScan, isScanning, initialUrl = '' }) => {
  const [inputUrl, setInputUrl] = useState(initialUrl);

  useEffect(() => {
    if (initialUrl) {
      setInputUrl(initialUrl);
    }
  }, [initialUrl]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      onScan(inputUrl.trim());
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-8 md:my-12 relative z-10">
      <div className="text-center mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Verify Before You Click</h2>
        <p className="text-slate-400">Enter any URL to analyze it for phishing, malware, and fraud risks.</p>
      </div>

      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyber-primary to-cyber-accent rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center bg-slate-900 rounded-lg p-2 border border-slate-700 shadow-2xl">
          <div className="pl-3 pr-2 text-slate-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <input
            type="text"
            className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-slate-500 text-lg py-2 px-2 font-mono"
            placeholder="https://example.com/login"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            disabled={isScanning}
          />
          <button
            type="submit"
            disabled={isScanning || !inputUrl}
            className={`ml-2 px-6 py-3 rounded-md font-semibold text-white transition-all ${
              isScanning 
              ? 'bg-slate-700 cursor-not-allowed' 
              : 'bg-cyber-primary hover:bg-blue-600 shadow-lg shadow-blue-500/30'
            }`}
          >
            {isScanning ? (
              <div className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                SCANNING
              </div>
            ) : (
              'ANALYZE'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};