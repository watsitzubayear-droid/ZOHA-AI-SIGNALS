import React, { useState, useEffect, useRef, useMemo } from 'react';
import AssetSelector from './components/AssetSelector';
import SignalList from './components/SignalList';
import LiveTicker from './components/LiveTicker';
import TradingChart from './components/TradingChart';
import HistoryPanel from './components/HistoryPanel';
import { AnalysisState, Signal, HistoricalPerformance, AlertSound, RiskLevel } from './types';
import { ASSETS } from './constants';
import { GeminiSignalService } from './services/geminiService';

const NeuralLog: React.FC<{ messages: string[] }> = ({ messages }) => {
  const logEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => { logEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  return (
    <div className="glass-panel rounded-2xl p-4 border border-white/10 font-mono text-[9px] h-32 overflow-y-auto space-y-1 bg-black/60 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
      {messages.slice(-50).map((msg, i) => (
        <div key={i} className="flex gap-2">
          <span className="text-cyan-500/40">[{new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', second:'2-digit'})}]</span>
          <span className={msg.includes('!!!') ? 'text-rose-400 font-bold' : 'text-slate-500'}>{msg}</span>
        </div>
      ))}
      <div ref={logEndRef} />
    </div>
  );
};

const QuantumBackground = ({ intensity }: { intensity: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let frame: number;
    let particles: any[] = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    const create = () => {
      particles = [];
      for(let i=0; i<150; i++) particles.push({
        x: Math.random()*canvas.width, y: Math.random()*canvas.height, z: Math.random()*1000,
        s: Math.random()*1.5, speed: Math.random()*0.8+0.2
      });
    };
    const draw = () => {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      particles.forEach(p => {
        p.z -= p.speed * (1 + intensity/50);
        if(p.z <= 1) p.z = 1000;
        const k = 800/p.z;
        const px = (p.x - canvas.width/2)*k + canvas.width/2;
        const py = (p.y - canvas.height/2)*k + canvas.height/2;
        if(px>0 && px<canvas.width && py>0 && py<canvas.height) {
          ctx.beginPath(); ctx.arc(px, py, p.s*k, 0, Math.PI*2);
          ctx.fillStyle = `rgba(34, 211, 238, ${0.4 * (1-p.z/1000)})`;
          ctx.fill();
        }
      });
      frame = requestAnimationFrame(draw);
    };
    window.addEventListener('resize', resize);
    resize(); create(); draw();
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(frame); };
  }, [intensity]);
  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-30" />;
};

const App: React.FC = () => {
  const [selectedAssets, setSelectedAssets] = useState<string[]>(['EURUSD_OTC', 'USDINR_OTC', 'GOLD_OTC']);
  const [currentTime, setCurrentTime] = useState('');
  const [chartType, setChartType] = useState<'candlestick' | 'line'>('candlestick');
  const [confidenceThreshold, setConfidenceThreshold] = useState(95);
  const [momentumFilter, setMomentumFilter] = useState(60);
  const [volatilityFilter, setVolatilityFilter] = useState(85);
  const [historyPeriod, setHistoryPeriod] = useState('1 Month');
  const [historicalData, setHistoricalData] = useState<HistoricalPerformance | null>(null);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [timeframe, setTimeframe] = useState('M1');
  const [neuralLogs, setNeuralLogs] = useState<string[]>(['CORE SYNC ACTIVE', '95% ACCURACY FILTER ENGAGED']);
  const [traderName, setTraderName] = useState('ZOHA');
  
  const [selectedRisk, setSelectedRisk] = useState<RiskLevel | 'ALL'>('ALL');

  const [state, setState] = useState<AnalysisState>({
    isGenerating: false,
    signals: [],
    rawSignals: [],
    progress: 0,
    currentStep: ''
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const service = useRef(new GeminiSignalService());

  const toggleAsset = (id: string) => {
    setSelectedAssets(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const primaryAsset = useMemo(() => ASSETS.find(a => a.id === selectedAssets[0]) || ASSETS[0], [selectedAssets]);
  const addLog = (msg: string) => setNeuralLogs(prev => [...prev.slice(-49), msg]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      }).format(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    const fetchHistory = async () => {
      setIsHistoryLoading(true);
      try {
        const data = await service.current.getHistoricalPerformance(primaryAsset.id, historyPeriod);
        if (active) setHistoricalData(data);
      } catch (e) { console.error(e); } finally { if (active) setIsHistoryLoading(false); }
    };
    fetchHistory();
    return () => { active = false; };
  }, [primaryAsset.id, historyPeriod]);

  const generateSignals = async () => {
    if (selectedAssets.length === 0) return;
    setState(prev => ({ ...prev, isGenerating: true, signals: [], rawSignals: [], progress: 0 }));
    addLog(`INITIATING 95% VECTOR DECODE...`);
    
    for (let i = 0; i <= 100; i += 2) {
      setState(prev => ({ ...prev, progress: i }));
      await new Promise(r => setTimeout(r, 15));
    }

    try {
      const generated = await service.current.generateSignals(selectedAssets, timeframe, currentTime);
      const validated = generated.filter(s => s.accuracy >= 95);
      setState(prev => ({ ...prev, signals: validated, rawSignals: generated, isGenerating: false }));
      addLog(`LINK ESTABLISHED: ${validated.length} HIGH-CONFIDENCE VECTORS`);
      
      setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), 300);
    } catch (error) {
      addLog(`!!! NEURAL LINK FAULT !!!`);
      setState(prev => ({ ...prev, isGenerating: false }));
    }
  };

  const filteredSignals = useMemo(() => {
    return state.signals.filter(s => {
      if (s.accuracy < confidenceThreshold) return false;
      if (s.momentum < momentumFilter) return false;
      if (s.volatility > volatilityFilter) return false;
      if (selectedRisk !== 'ALL' && s.riskLevel !== selectedRisk) return false;
      return true;
    });
  }, [state.signals, confidenceThreshold, momentumFilter, volatilityFilter, selectedRisk]);

  const exportSignalsData = (format: 'JSON' | 'CSV' | 'TXT') => {
    const signalsToExport = filteredSignals.length > 0 ? filteredSignals : state.signals;
    if (signalsToExport.length === 0) return;
    
    let content = '';
    let mimeType = '';
    let extension = '';

    if (format === 'JSON') {
      content = JSON.stringify(signalsToExport, null, 2);
      mimeType = 'application/json';
      extension = 'json';
    } else if (format === 'CSV') {
      const headers = 'Asset,Time,Direction,Accuracy,Strategy,Reasoning,RiskLevel,Sentiment,Momentum,Volatility\n';
      const rows = signalsToExport.map(s => `"${s.asset}","${s.time}","${s.direction}",${s.accuracy}%,"${s.strategy}","${s.reasoning}","${s.riskLevel}","${s.sentiment}",${s.momentum},${s.volatility}`).join('\n');
      content = headers + rows;
      mimeType = 'text/csv';
      extension = 'csv';
    } else if (format === 'TXT') {
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-GB'); 
      
      content = `UR ${traderName.toUpperCase()} TRADER\n`;
      content += `📆DATE: ${dateStr}\n`;
      content += `🇧🇩UCT +06.00🇧🇩\n\n`;
      content += `👉FOLLOW RULES 👈\n`;
      content += `===============================\n`;
      content += `1) USE 1 STEP MTG.\n`;
      content += `2) AVOID GAPUP/DOWN.\n`;
      content += `3) AVOID AFTER A DOZI.\n`;
      content += `4) AVOID ON OPPOSITE TREND.\n`;
      content += `5) AVOID AFTER A BIG CANDLE.\n`;
      content += `6) AVOID BACK TO BACK 3 CANDEL.\n`;
      content += `===============================\n`;
      content += `⏰TRADE TIME – 1 MINT\n\n`;
      
      signalsToExport.forEach(s => {
        // Format asset names for the txt report: "USD/BDT (OTC)" -> "USDBDT-OTC"
        const cleanedAsset = s.asset.replace('/', '').replace(' (OTC)', '-OTC').replace(/ /g, '');
        const direction = s.direction === 'CALL' ? 'BUY' : 'PUT';
        content += `${s.timeframe};${cleanedAsset};${s.time};${direction}\n`;
      });
      
      content += `===============================\n`;
      content += `"USE SAFETY MARGIN FOR BETTER ACCURACY" 🤝\n`;
      content += `===============================\n`;
      content += `1 SIGNAL WIN=1% GAIN❤️\n`;
      content += `3% GAIN=STOP WIN♨️ ✅\n`;
      content += `SIGNAL MADE BY:- 𝕌 ℝ ${traderName.toUpperCase()}\n`;
      
      mimeType = 'text/plain';
      extension = 'txt';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `UR_${traderName.toUpperCase()}_TRADER_${Date.now()}.${extension}`;
    link.click();
    URL.revokeObjectURL(url);
    addLog(`DUMPING ${format} REPORT: ${signalsToExport.length} SIGNALS`);
  };

  return (
    <div className="min-h-screen bg-[#000205] text-slate-200 overflow-x-hidden pt-12 relative">
      <LiveTicker />
      <QuantumBackground intensity={state.isGenerating ? 100 : 30} />
      
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 py-12 space-y-12">
        {/* HUD Header */}
        <div className="flex flex-wrap justify-between items-center glass-panel px-10 py-8 rounded-[2.5rem] shadow-[0_0_60px_rgba(0,0,0,0.8)] border-cyan-500/20 animate-pulse-border">
          <div className="flex items-center gap-8">
            <div className="relative h-14 w-14 flex items-center justify-center">
              <div className="absolute inset-0 bg-cyan-500 rounded-full animate-ping opacity-20"></div>
              <div className="relative w-6 h-6 rounded-full bg-cyan-400 shadow-[0_0_30px_#22d3ee]"></div>
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-orbitron font-black text-cyan-400 tracking-[0.5em] uppercase block">TRADER: {traderName.toUpperCase()}</span>
              <span className="text-lg font-orbitron text-white font-black tracking-[0.2em] uppercase luminous-text-cyan">LINK: DHAKA_BDT</span>
            </div>
          </div>
          
          <div className="flex items-center gap-12">
            <div className="hidden xl:block w-72">
               <NeuralLog messages={neuralLogs} />
            </div>
            <div className="text-right">
               <div className="text-6xl font-orbitron font-black text-white tabular-nums tracking-tighter luminous-text-cyan">
                 {currentTime}
               </div>
               <div className="text-[10px] font-orbitron text-slate-500 uppercase font-black tracking-widest mt-2 flex items-center justify-end gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]"></div>
                 STABLE CONNECTION
               </div>
            </div>
          </div>
        </div>

        <header className="flex flex-col items-center text-center space-y-2 py-8">
           <div className="relative group cursor-default">
             <div className="absolute -inset-10 bg-cyan-500/10 blur-[100px] rounded-full group-hover:bg-cyan-500/20 transition-all duration-1000"></div>
             <h1 className="relative text-8xl md:text-[12rem] font-orbitron font-black tracking-tighter leading-none select-none crt-flicker">
               <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-800">ZOHA</span>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-500 bg-[size:200%] animate-gradient-x drop-shadow-[0_0_50px_rgba(6,182,212,0.4)]"> AI</span>
             </h1>
          </div>
          <p className="text-cyan-400/60 font-orbitron text-[11px] tracking-[0.8em] uppercase font-black mt-4">
            95% ACCURACY NEURAL DECODER
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <section className="lg:col-span-8 space-y-10">
            <div className="glass-panel rounded-[3.5rem] p-10 border border-white/10 shadow-2xl overflow-hidden">
               <div className="flex justify-between items-center mb-12">
                  <div className="flex glass-panel p-1 rounded-2xl border border-white/10 bg-black/40 shadow-lg">
                     <button onClick={() => setChartType('candlestick')} className={`px-10 py-3 rounded-xl text-[10px] font-orbitron font-black transition-all ${chartType === 'candlestick' ? 'bg-cyan-500/20 text-white shadow-[0_0_15px_rgba(34,211,238,0.3)]' : 'text-slate-500 hover:text-slate-300'}`}>CANDLES</button>
                     <button onClick={() => setChartType('line')} className={`px-10 py-3 rounded-xl text-[10px] font-orbitron font-black transition-all ${chartType === 'line' ? 'bg-cyan-500/20 text-white shadow-[0_0_15px_rgba(34,211,238,0.3)]' : 'text-slate-500 hover:text-slate-300'}`}>VECTOR</button>
                  </div>
                  <div className="px-8 py-3 rounded-2xl bg-cyan-500/5 border border-cyan-500/20 flex items-center gap-3">
                     <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                     <span className="text-[10px] font-orbitron font-black text-cyan-400 tracking-widest uppercase">95%+ MODE</span>
                  </div>
               </div>
               
               <TradingChart assetId={primaryAsset.id} assetName={primaryAsset.name} signals={state.signals} chartType={chartType} />
               
               <div className="mt-16 space-y-16">
                 <AssetSelector selectedAssets={selectedAssets} onChange={toggleAsset} />
                 
                 <div className="flex flex-col items-center pt-8">
                   <button 
                     onClick={generateSignals}
                     disabled={state.isGenerating || selectedAssets.length === 0}
                     className={`group relative px-20 py-8 rounded-[3rem] font-orbitron font-black text-xl tracking-[0.3em] overflow-hidden transition-all duration-700
                       ${state.isGenerating ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95 shadow-[0_0_100px_rgba(6,182,212,0.3)]'}
                     `}
                   >
                     <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-cyan-400 to-emerald-500 animate-gradient-x bg-[size:200%] group-hover:bg-[size:100%] transition-all duration-700"></div>
                     <span className="relative z-10 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                       {state.isGenerating ? 'DECODING...' : 'DECODE SIGNALS'}
                     </span>
                     <div className="absolute inset-0 border-4 border-white/20 rounded-[3rem] m-1 animate-pulse"></div>
                   </button>
                   
                   {state.isGenerating && (
                     <div className="mt-8 w-96 space-y-3 animate-in fade-in duration-700">
                        <div className="flex justify-between items-center text-[10px] font-orbitron font-black text-cyan-400 tracking-widest">
                          <span>QUANTUM VECTORING</span>
                          <span>{state.progress}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-[2px] border border-white/10">
                          <div className="h-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-emerald-500 rounded-full transition-all duration-300 shadow-[0_0_20px_#06b6d4]" style={{ width: `${state.progress}%` }}></div>
                        </div>
                     </div>
                   )}
                 </div>
               </div>
            </div>

            <div ref={scrollRef} className="pt-10">
              <SignalList signals={filteredSignals} />
            </div>
          </section>

          <aside className="lg:col-span-4 space-y-10">
             {/* Profile Panel */}
             <div className="glass-panel rounded-[3rem] p-8 border border-white/10 space-y-6">
                <h3 className="text-xs font-orbitron font-black text-cyan-400 tracking-widest uppercase">TRADER_IDENTITY</h3>
                <div className="space-y-4">
                   <div className="space-y-2">
                      <label className="text-[9px] font-orbitron text-slate-500 uppercase font-black">PROFILE_ALIAS</label>
                      <input 
                        type="text" 
                        value={traderName} 
                        onChange={(e) => setTraderName(e.target.value)}
                        className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 font-mono text-sm text-white focus:border-cyan-500/50 outline-none transition-all"
                        placeholder="ENTER ALIAS..."
                      />
                   </div>
                </div>
             </div>

            <div className="glass-panel rounded-[3rem] p-8 border border-white/10 space-y-8">
               <h3 className="text-xs font-orbitron font-black text-cyan-400 tracking-widest uppercase">STOCHASTIC FILTERS</h3>
               <div className="space-y-8">
                 <div className="space-y-3">
                   <div className="flex justify-between items-center">
                     <label className="text-[9px] font-orbitron font-black text-slate-500 uppercase tracking-widest">MIN ACCURACY</label>
                     <span className="text-sm font-mono font-black text-cyan-400">{confidenceThreshold}%</span>
                   </div>
                   <input type="range" min="90" max="99" value={confidenceThreshold} onChange={(e) => setConfidenceThreshold(parseInt(e.target.value))} className="w-full accent-cyan-400 h-1 bg-white/10 rounded-full appearance-none cursor-pointer" />
                 </div>
                 
                 <div className="space-y-3">
                   <div className="flex justify-between items-center">
                     <label className="text-[9px] font-orbitron font-black text-slate-500 uppercase tracking-widest">MOMENTUM INDEX</label>
                     <span className="text-sm font-mono font-black text-emerald-400">{momentumFilter}+</span>
                   </div>
                   <input type="range" min="30" max="95" value={momentumFilter} onChange={(e) => setMomentumFilter(parseInt(e.target.value))} className="w-full accent-emerald-400 h-1 bg-white/10 rounded-full appearance-none cursor-pointer" />
                 </div>
               </div>
            </div>

            <div className="glass-panel rounded-[3rem] p-8 border border-white/10 space-y-6">
               <h3 className="text-xs font-orbitron font-black text-cyan-400 tracking-widest uppercase">DATA EXPORT</h3>
               <div className="grid grid-cols-1 gap-3">
                 <button onClick={() => exportSignalsData('TXT')} className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-orbitron font-black text-slate-300 hover:bg-cyan-500 hover:text-black transition-all uppercase tracking-widest">EXPORT AS .TXT (UR TRADER)</button>
                 <button onClick={() => exportSignalsData('JSON')} className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-orbitron font-black text-slate-300 hover:bg-white/10 transition-all uppercase tracking-widest">DUMP JSON LOG</button>
               </div>
            </div>

            <HistoryPanel data={historicalData} isLoading={isHistoryLoading} />
          </aside>
        </main>
      </div>
    </div>
  );
};

export default App;