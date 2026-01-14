
import { Asset, AssetCategory } from './types';

export const ASSETS: Asset[] = [
  // --- REAL FOREX MARKETS ---
  { id: 'EURUSD', name: 'EUR/USD', category: AssetCategory.FOREX, payout: 80 },
  { id: 'GBPUSD', name: 'GBP/USD', category: AssetCategory.FOREX, payout: 78 },
  { id: 'USDJPY', name: 'USD/JPY', category: AssetCategory.FOREX, payout: 74 },
  { id: 'AUDUSD', name: 'AUD/USD', category: AssetCategory.FOREX, payout: 67 },
  { id: 'USDCAD', name: 'USD/CAD', category: AssetCategory.FOREX, payout: 57 },
  { id: 'USDCHF', name: 'USD/CHF', category: AssetCategory.FOREX, payout: 56 },
  { id: 'EURJPY', name: 'EUR/JPY', category: AssetCategory.FOREX, payout: 87 },
  { id: 'EURGBP', name: 'EUR/GBP', category: AssetCategory.FOREX, payout: 85 },
  { id: 'GBPJPY', name: 'GBP/JPY', category: AssetCategory.FOREX, payout: 82 },
  { id: 'CADJPY', name: 'CAD/JPY', category: AssetCategory.FOREX, payout: 77 },
  { id: 'AUDJPY', name: 'AUD/JPY', category: AssetCategory.FOREX, payout: 76 },
  { id: 'EURCAD', name: 'EUR/CAD', category: AssetCategory.FOREX, payout: 74 },
  { id: 'AUDCAD', name: 'AUD/CAD', category: AssetCategory.FOREX, payout: 72 },
  { id: 'GBPAUD', name: 'GBP/AUD', category: AssetCategory.FOREX, payout: 72 },
  { id: 'GBPCAD', name: 'GBP/CAD', category: AssetCategory.FOREX, payout: 72 },
  { id: 'AUDCHF', name: 'AUD/CHF', category: AssetCategory.FOREX, payout: 70 },
  { id: 'EURAUD', name: 'EUR/AUD', category: AssetCategory.FOREX, payout: 70 },
  { id: 'CHFJPY', name: 'CHF/JPY', category: AssetCategory.FOREX, payout: 68 },
  { id: 'GBPCHF', name: 'GBP/CHF', category: AssetCategory.FOREX, payout: 68 },
  { id: 'EURCHF', name: 'EUR/CHF', category: AssetCategory.FOREX, payout: 65 },

  // --- OTC FOREX MARKETS (Quotex Style) ---
  { id: 'USDEGP_OTC', name: 'USD/EGP (OTC)', category: AssetCategory.OTC, payout: 95 },
  { id: 'USDTRY_OTC', name: 'USD/TRY (OTC)', category: AssetCategory.OTC, payout: 94 },
  { id: 'USDPKR_OTC', name: 'USD/PKR (OTC)', category: AssetCategory.OTC, payout: 93 },
  { id: 'USDBRL_OTC', name: 'USD/BRL (OTC)', category: AssetCategory.OTC, payout: 92 },
  { id: 'EURSGD_OTC', name: 'EUR/SGD (OTC)', category: AssetCategory.OTC, payout: 92 },
  { id: 'NZDCAD_OTC', name: 'NZD/CAD (OTC)', category: AssetCategory.OTC, payout: 89 },
  { id: 'USDARS_OTC', name: 'USD/ARS (OTC)', category: AssetCategory.OTC, payout: 89 },
  { id: 'USDPHP_OTC', name: 'USD/PHP (OTC)', category: AssetCategory.OTC, payout: 88 },
  { id: 'NZDJPY_OTC', name: 'NZD/JPY (OTC)', category: AssetCategory.OTC, payout: 87 },
  { id: 'USDIDR_OTC', name: 'USD/IDR (OTC)', category: AssetCategory.OTC, payout: 83 },
  { id: 'USDMXN_OTC', name: 'USD/MXN (OTC)', category: AssetCategory.OTC, payout: 81 },
  { id: 'USDCOP_OTC', name: 'USD/COP (OTC)', category: AssetCategory.OTC, payout: 80 },
  { id: 'EURNZD_OTC', name: 'EUR/NZD (OTC)', category: AssetCategory.OTC, payout: 79 },
  { id: 'AUDNZD_OTC', name: 'AUD/NZD (OTC)', category: AssetCategory.OTC, payout: 78 },
  { id: 'NZDCHF_OTC', name: 'NZD/CHF (OTC)', category: AssetCategory.OTC, payout: 78 },
  { id: 'CADCHF_OTC', name: 'CAD/CHF (OTC)', category: AssetCategory.OTC, payout: 77 },
  { id: 'NZDUSD_OTC', name: 'NZD/USD (OTC)', category: AssetCategory.OTC, payout: 77 },
  { id: 'USDDZD_OTC', name: 'USD/DZD (OTC)', category: AssetCategory.OTC, payout: 77 },
  { id: 'USDINR_OTC', name: 'USD/INR (OTC)', category: AssetCategory.OTC, payout: 77 },
  { id: 'USDNGN_OTC', name: 'USD/NGN (OTC)', category: AssetCategory.OTC, payout: 77 },
  { id: 'USDBDT_OTC', name: 'USD/BDT (OTC)', category: AssetCategory.OTC, payout: 74 },
  { id: 'GBPNZD_OTC', name: 'GBP/NZD (OTC)', category: AssetCategory.OTC, payout: 61 },
  { id: 'EURUSD_OTC', name: 'EUR/USD (OTC)', category: AssetCategory.OTC, payout: 92 },
  { id: 'GBPUSD_OTC', name: 'GBP/USD (OTC)', category: AssetCategory.OTC, payout: 91 },
  { id: 'USDJPY_OTC', name: 'USD/JPY (OTC)', category: AssetCategory.OTC, payout: 90 },
  { id: 'AUDUSD_OTC', name: 'AUD/USD (OTC)', category: AssetCategory.OTC, payout: 89 },
  { id: 'USDCAD_OTC', name: 'USD/CAD (OTC)', category: AssetCategory.OTC, payout: 88 },
  { id: 'USDCHF_OTC', name: 'USD/CHF (OTC)', category: AssetCategory.OTC, payout: 88 },

  // --- STOCKS OTC MARKETS ---
  { id: 'APPLE_OTC', name: 'Apple (OTC)', category: AssetCategory.OTC, payout: 93 },
  { id: 'AMAZON_OTC', name: 'Amazon (OTC)', category: AssetCategory.OTC, payout: 92 },
  { id: 'GOOGLE_OTC', name: 'Google (OTC)', category: AssetCategory.OTC, payout: 91 },
  { id: 'META_OTC', name: 'Meta (OTC)', category: AssetCategory.OTC, payout: 90 },
  { id: 'MICROSOFT_OTC', name: 'Microsoft (OTC)', category: AssetCategory.OTC, payout: 91 },
  { id: 'TESLA_OTC', name: 'Tesla (OTC)', category: AssetCategory.OTC, payout: 95 },
  { id: 'BOEING_OTC', name: 'Boeing (OTC)', category: AssetCategory.OTC, payout: 89 },
  { id: 'INTEL_OTC', name: 'Intel (OTC)', category: AssetCategory.OTC, payout: 88 },
  { id: 'MCDONALDS_OTC', name: 'McDonalds (OTC)', category: AssetCategory.OTC, payout: 87 },
  { id: 'ALIBABA_OTC', name: 'Alibaba (OTC)', category: AssetCategory.OTC, payout: 88 },
  { id: 'VISA_OTC', name: 'Visa (OTC)', category: AssetCategory.OTC, payout: 89 },
  { id: 'DISNEY_OTC', name: 'Disney (OTC)', category: AssetCategory.OTC, payout: 91 },
  { id: 'NETFLIX_OTC', name: 'Netflix (OTC)', category: AssetCategory.OTC, payout: 92 },
  { id: 'NVIDIA_OTC', name: 'Nvidia (OTC)', category: AssetCategory.OTC, payout: 95 },
  { id: 'ADOBE_OTC', name: 'Adobe (OTC)', category: AssetCategory.OTC, payout: 88 },
  { id: 'WALMART_OTC', name: 'Walmart (OTC)', category: AssetCategory.OTC, payout: 86 },

  // --- COMMODITIES & INDICES ---
  { id: 'GOLD_OTC', name: 'Gold (OTC)', category: AssetCategory.OTC, payout: 94 },
  { id: 'SILVER_OTC', name: 'Silver (OTC)', category: AssetCategory.OTC, payout: 91 },
  { id: 'UKBRENT_OTC', name: 'UKBrent (OTC)', category: AssetCategory.OTC, payout: 89 },
  { id: 'US30_OTC', name: 'Dow Jones (OTC)', category: AssetCategory.OTC, payout: 92 },
  { id: 'US500_OTC', name: 'S&P 500 (OTC)', category: AssetCategory.OTC, payout: 91 },
  { id: 'NAS100_OTC', name: 'Nasdaq 100 (OTC)', category: AssetCategory.OTC, payout: 93 },
];

export const TIMEFRAMES = [
  { id: 'M1', label: '1M', value: 60 },
  { id: 'M5', label: '5M', value: 300 },
  { id: 'M15', label: '15M', value: 900 },
];

export const TRADING_RULES = [
  "USE 1 STEP MTG",
  "AVOID GAPUP/DOWN",
  "AVOID AFTER A DOJI",
  "AVOID ON OPPOSITE TREND",
  "AVOID AFTER A BIG CANDLE",
  "AVOID BACK TO BACK 3 CANDLE"
];
