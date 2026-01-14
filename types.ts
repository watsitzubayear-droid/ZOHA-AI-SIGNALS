
export enum AssetCategory {
  FOREX = 'Forex',
  STOCKS = 'Stocks',
  INDICES = 'Indices',
  COMMODITIES = 'Commodities',
  CRYPTO = 'Crypto',
  OTC = 'OTC'
}

export type AlertSound = 'none' | 'ping' | 'sonar' | 'tech' | 'voice';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
export type Sentiment = 'BULLISH' | 'BEARISH' | 'NEUTRAL';

export interface Asset {
  id: string;
  name: string;
  category: AssetCategory;
  payout: number;
}

export interface PriceData {
  id: string;
  price: number;
  change: number;
  changePercent: number;
  timestamp: number;
}

export interface OhlcData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface LiveMetrics {
  svmConfidence: number;
  mhiProbability: number;
  fibConfluence: number;
  volatilityIndex: number;
}

export interface Signal {
  id: string;
  asset: string;
  time: string;
  direction: 'CALL' | 'PUT';
  timeframe: string;
  strategy: string;
  accuracy: number;
  martingaleSteps: number;
  reasoning: string;
  riskLevel: RiskLevel;
  sentiment: Sentiment;
  momentum: number; // 0-100
  volatility: number; // 0-100
}

export interface HistoricalPerformance {
  assetId: string;
  period: string;
  winRate: number;
  avgAccuracy: number;
  totalSignals: number;
  trend: { date: string; accuracy: number; win: boolean }[];
}

export interface AnalysisState {
  isGenerating: boolean;
  signals: Signal[];
  rawSignals: Signal[]; // Store all signals before UI filtering
  progress: number;
  currentStep: string;
}
