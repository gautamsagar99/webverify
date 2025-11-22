export enum ThreatLevel {
  SAFE = 'SAFE',
  SUSPICIOUS = 'SUSPICIOUS',
  MALICIOUS = 'MALICIOUS',
  UNKNOWN = 'UNKNOWN'
}

export interface AnalysisResult {
  url: string;
  trustScore: number; // 0 to 100
  threatLevel: ThreatLevel;
  summary: string;
  indicators: string[];
  technicalDetails: {
    domainAge?: string;
    hasSsl: boolean;
    isIpAddress: boolean;
    typosquattingLikelihood: string; // "Low", "Medium", "High"
  };
  timestamp: number;
}

export interface ScanHistoryItem {
  id: string;
  url: string;
  timestamp: number;
  threatLevel: ThreatLevel;
  trustScore: number;
}