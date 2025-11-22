import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ScannerInput } from './components/ScannerInput';
import { ReportCard } from './components/ReportCard';
import { HistoryPanel } from './components/HistoryPanel';
import { analyzeUrlWithGemini } from './services/geminiService';
import { AnalysisResult, ScanHistoryItem, ThreatLevel } from './types';

export default function App() {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ScanHistoryItem[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('sentinel_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const handleScan = async (url: string) => {
    setIsScanning(true);
    setError(null);
    setResult(null);

    try {
      const analysis = await analyzeUrlWithGemini(url);
      setResult(analysis);
      
      // Update History
      const newItem: ScanHistoryItem = {
        id: Date.now().toString(),
        url: analysis.url,
        threatLevel: analysis.threatLevel,
        trustScore: analysis.trustScore,
        timestamp: analysis.timestamp
      };

      setHistory(prev => {
        const updated = [newItem, ...prev].slice(0, 10); // Keep last 10
        localStorage.setItem('sentinel_history', JSON.stringify(updated));
        return updated;
      });

    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsScanning(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  // Allow re-opening a history item (simplified: we don't store full report in history, 
  // so we just re-populate scan input or ideally, we would store full report. 
  // For this demo, let's just re-scan or show a message. 
  // Better UX: Let's just put it in the input so they can scan again easily if we didn't cache the full report)
  const handleHistorySelect = (item: ScanHistoryItem) => {
     // In a real app we might cache the full report. 
     // Here we will just trigger a re-scan for simplicity to get the fresh report.
     handleScan(item.url);
  };

  return (
    <div className="min-h-screen bg-cyber-dark text-slate-200 font-sans pb-12">
      {/* Background Grid Effect */}
      <div className="fixed inset-0 z-0 pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>
      
      <Header />

      <main className="container mx-auto px-4 relative z-10">
        {!result && (
          <div className="animate-fade-in-down">
            <ScannerInput onScan={handleScan} isScanning={isScanning} />
            
            {/* Quick Features Grid (Only show when no result) */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-16">
               {[
                 { title: "AI Pattern Recognition", desc: "Detects subtle typosquatting and homograph attacks that humans miss.", icon: "M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" },
                 { title: "Real-time Analysis", desc: "Scans domain structures and heuristic patterns in milliseconds.", icon: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" },
                 { title: "Threat Intelligence", desc: "Leverages Gemini 2.5 Flash vast knowledge base of known phishing vectors.", icon: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" }
               ].map((feature, idx) => (
                 <div key={idx} className="bg-slate-800/30 border border-slate-700/50 p-6 rounded-lg hover:bg-slate-800/50 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center mb-4 text-cyber-primary border border-slate-700">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-slate-400 text-sm">{feature.desc}</p>
                 </div>
               ))}
             </div>
          </div>
        )}

        {error && (
          <div className="max-w-2xl mx-auto mt-8 p-4 bg-red-500/10 border border-red-500/50 text-red-200 rounded-lg flex items-center gap-3 animate-pulse">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 shrink-0">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            {error}
          </div>
        )}

        {result && (
          <ReportCard result={result} onReset={handleReset} />
        )}

        {!result && history.length > 0 && (
          <HistoryPanel history={history} onSelect={handleHistorySelect} />
        )}
      </main>
    </div>
  );
}