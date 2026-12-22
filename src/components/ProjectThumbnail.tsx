import React from 'react';

interface ProjectThumbnailProps {
  projectId: string;
}

export const ProjectThumbnail: React.FC<ProjectThumbnailProps> = ({ projectId }) => {
  switch (projectId) {
    case 'nexus':
      return (
        <div className="w-full h-full bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-4 flex flex-col justify-between relative overflow-hidden select-none">
          {/* Background grid */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#818cf8_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Zero-Shot TimesFM Pipeline
            </span>
            <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              FastAPI Serving
            </span>
          </div>

          {/* Diagram graphic */}
          <div className="relative z-10 my-auto py-2">
            <div className="flex items-center justify-between gap-1 text-[10px] font-medium text-slate-300">
              <div className="px-2 py-1 rounded bg-slate-800/90 border border-slate-700 text-center shadow">
                <span className="block text-[9px] text-slate-400">Input</span>
                30+ Days Sales
              </div>
              <span className="text-indigo-400 font-bold">&rarr;</span>
              <div className="px-2 py-1 rounded bg-indigo-900/60 border border-indigo-500/50 text-center text-indigo-200 shadow">
                <span className="block text-[9px] text-indigo-300">Router</span>
                Burn-in Check
              </div>
              <span className="text-indigo-400 font-bold">&rarr;</span>
              <div className="px-2 py-1 rounded bg-blue-900/60 border border-blue-500/50 text-center text-blue-200 shadow">
                <span className="block text-[9px] text-blue-300">Foundation</span>
                TimesFM
              </div>
              <span className="text-indigo-400 font-bold">&rarr;</span>
              <div className="px-2 py-1 rounded bg-emerald-900/60 border border-emerald-500/50 text-center text-emerald-200 shadow">
                <span className="block text-[9px] text-emerald-300">Forecast</span>
                PostgreSQL
              </div>
            </div>

            {/* Time series mini line graph */}
            <div className="mt-2 h-8 w-full flex items-end gap-1 px-1">
              {[25, 35, 30, 48, 42, 60, 55, 70, 68, 85, 92, 98].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end h-full">
                  <div
                    style={{ height: `${h}%` }}
                    className={`w-full rounded-t transition-all duration-300 ${
                      i >= 8 ? 'bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]' : 'bg-slate-700'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 font-mono">
            <span>Burn-in Latency: 0ms</span>
            <span className="text-indigo-300 font-semibold">Cold-Start Solved</span>
          </div>
        </div>
      );

    case 'stocklab':
      return (
        <div className="w-full h-full bg-gradient-to-br from-slate-950 via-blue-950/60 to-slate-900 p-4 flex flex-col justify-between relative overflow-hidden select-none">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#60a5fa_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
              Redis Caching & Fin-API
            </span>
            <span className="text-[10px] text-blue-400 font-mono">
              Flask Modular API
            </span>
          </div>

          {/* Visual Architecture */}
          <div className="relative z-10 my-auto py-2">
            <div className="flex items-center justify-around gap-2 text-[10px]">
              <div className="p-2 rounded-lg bg-slate-800/90 border border-slate-700 text-center">
                <div className="text-amber-400 font-bold">KOSPI / Market</div>
                <div className="text-[9px] text-slate-400">Financial API</div>
              </div>
              <div className="text-blue-400 font-bold">&harr;</div>
              <div className="p-2 rounded-lg bg-rose-950/50 border border-rose-600/40 text-center shadow-lg">
                <div className="text-rose-300 font-bold">Redis Cache</div>
                <div className="text-[9px] text-rose-400">High-speed Read</div>
              </div>
              <div className="text-blue-400 font-bold">&harr;</div>
              <div className="p-2 rounded-lg bg-emerald-950/50 border border-emerald-600/40 text-center">
                <div className="text-emerald-300 font-bold">MariaDB</div>
                <div className="text-[9px] text-emerald-400">Indexed Storage</div>
              </div>
            </div>

            {/* Candlestick mockup */}
            <div className="mt-3 flex items-center justify-center gap-3 h-7">
              {[
                { h: 'h-4', top: true },
                { h: 'h-6', top: false },
                { h: 'h-5', top: true },
                { h: 'h-7', top: true },
                { h: 'h-6', top: false },
                { h: 'h-5', top: true }
              ].map((bar, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-0.5 h-1 bg-slate-500" />
                  <div className={`w-3 ${bar.h} rounded-xs ${bar.top ? 'bg-red-500' : 'bg-blue-500'}`} />
                  <div className="w-0.5 h-1 bg-slate-500" />
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 font-mono">
            <span>Query Bottleneck: Resolved</span>
            <span className="text-blue-300 font-semibold">Real-time Simulation</span>
          </div>
        </div>
      );

    case 'pearl-abyss-rag':
      return (
        <div className="w-full h-full bg-gradient-to-br from-purple-950 via-slate-900 to-indigo-950 p-4 flex flex-col justify-between relative overflow-hidden select-none">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#c084fc_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
              GRU + ChromaDB RAG
            </span>
            <span className="text-[10px] text-purple-400 font-mono">
              Explainable AI (XAI)
            </span>
          </div>

          {/* Pipeline flow */}
          <div className="relative z-10 my-auto py-2">
            <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="p-1.5 rounded bg-slate-800/80 border border-slate-700">
                <span className="text-purple-300 font-bold block">News Scraping</span>
                <span className="text-[9px] text-slate-400">Dynamic/Static</span>
              </div>
              <div className="p-1.5 rounded bg-purple-900/60 border border-purple-500/50 shadow">
                <span className="text-purple-200 font-bold block">ChromaDB</span>
                <span className="text-[9px] text-purple-300">Vector Embedding</span>
              </div>
              <div className="p-1.5 rounded bg-indigo-900/60 border border-indigo-500/50 shadow">
                <span className="text-indigo-200 font-bold block">Ollama Gemma</span>
                <span className="text-[9px] text-indigo-300">Few-shot Prompt</span>
              </div>
            </div>

            <div className="mt-2 text-center">
              <div className="inline-block px-3 py-1 rounded-full bg-slate-800 border border-purple-500/40 text-[10px] text-purple-200">
                <span className="text-emerald-400 font-semibold">GRU Time-series</span> + <span className="text-purple-300 font-semibold">RAG Report</span> &rarr; Automated Insights
              </div>
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 font-mono">
            <span>Hallucination: 0%</span>
            <span className="text-purple-300 font-semibold">Gradio Dashboard</span>
          </div>
        </div>
      );

    case 'salary-prediction':
      return (
        <div className="w-full h-full bg-gradient-to-br from-slate-950 via-emerald-950/60 to-slate-900 p-4 flex flex-col justify-between relative overflow-hidden select-none">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              XGBoost Regression
            </span>
            <span className="text-[10px] text-emerald-400 font-mono font-bold">
              R² = 0.9792
            </span>
          </div>

          <div className="relative z-10 my-auto py-2">
            <div className="space-y-1.5">
              <div className="flex items-center text-[10px]">
                <span className="w-20 text-slate-400">Linear Reg</span>
                <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="bg-slate-500 h-full rounded-full w-[65%]" />
                </div>
                <span className="w-12 text-right text-slate-400 text-[9px]">0.65</span>
              </div>
              <div className="flex items-center text-[10px]">
                <span className="w-20 text-slate-400">Random Forest</span>
                <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full w-[88%]" />
                </div>
                <span className="w-12 text-right text-blue-300 text-[9px]">0.88</span>
              </div>
              <div className="flex items-center text-[10px]">
                <span className="w-20 font-bold text-emerald-400">XGBoost Tuned</span>
                <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="bg-emerald-400 h-full rounded-full w-[98%] shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                </div>
                <span className="w-12 text-right font-bold text-emerald-300 text-[9px]">0.9792</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 font-mono">
            <span>Kaggle 250,000 Rows</span>
            <span className="text-emerald-300 font-semibold">GridSearchCV Optimized</span>
          </div>
        </div>
      );

    case 'msft-stock-prediction':
      return (
        <div className="w-full h-full bg-gradient-to-br from-cyan-950 via-slate-900 to-slate-950 p-4 flex flex-col justify-between relative overflow-hidden select-none">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#22d3ee_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              LSTM vs GRU Recurrent Net
            </span>
            <span className="text-[10px] text-cyan-400 font-mono">
              Sliding Window Lag
            </span>
          </div>

          <div className="relative z-10 my-auto py-2">
            <div className="flex items-center justify-center gap-3 text-[10px]">
              <div className="p-2 rounded bg-slate-800/90 border border-slate-700 text-center">
                <span className="text-slate-400 block text-[9px]">Features</span>
                <span className="font-semibold text-slate-200">OHLCV + VIX</span>
              </div>
              <span className="text-cyan-400 font-bold">&rarr;</span>
              <div className="p-2 rounded bg-cyan-950/60 border border-cyan-500/50 text-center">
                <span className="text-cyan-300 block text-[9px]">RNN Architecture</span>
                <span className="font-semibold text-cyan-200">LSTM / GRU Layers</span>
              </div>
              <span className="text-cyan-400 font-bold">&rarr;</span>
              <div className="p-2 rounded bg-slate-800/90 border border-slate-700 text-center">
                <span className="text-slate-400 block text-[9px]">Evaluation</span>
                <span className="font-semibold text-slate-200">MSE & Residual</span>
              </div>
            </div>

            {/* Neural curve mockup */}
            <div className="mt-2 h-6 flex items-center justify-center">
              <svg className="w-full h-full text-cyan-400" viewBox="0 0 200 40" fill="none">
                <path
                  d="M0,25 Q30,5 60,20 T120,15 T160,30 T200,10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                <path
                  d="M0,28 Q30,10 60,22 T120,18 T160,28 T200,8"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 font-mono">
            <span>Early Stopping Applied</span>
            <span className="text-cyan-300 font-semibold">Plotly Interactive</span>
          </div>
        </div>
      );

    case 'timesfm-graphrag-decision-system':
      return (
        <div className="w-full h-full bg-gradient-to-br from-teal-950/80 via-slate-900 to-indigo-950/80 p-4 flex flex-col justify-between relative overflow-hidden select-none">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
              TimesFM 2.5 × Neo4j GraphRAG
            </span>
            <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              100% On-Device XAI
            </span>
          </div>

          {/* Architecture Pipeline */}
          <div className="relative z-10 my-auto py-1">
            <div className="flex items-center justify-between gap-1 text-[10px]">
              <div className="flex-1 p-1.5 rounded bg-blue-950/60 border border-blue-500/40 text-center shadow">
                <span className="text-blue-300 font-bold block text-[10px]">TimesFM 2.5</span>
                <span className="text-[9px] text-blue-400/90">10~90% 신뢰구간</span>
              </div>
              <span className="text-teal-400 font-bold text-xs">+</span>
              <div className="flex-1 p-1.5 rounded bg-emerald-950/60 border border-emerald-500/40 text-center shadow">
                <span className="text-emerald-300 font-bold block text-[10px]">Neo4j Graph</span>
                <span className="text-[9px] text-emerald-400/90">시계열 엔티티</span>
              </div>
              <span className="text-teal-400 font-bold text-xs">&rarr;</span>
              <div className="flex-1 p-1.5 rounded bg-teal-950/60 border border-teal-500/50 text-center shadow">
                <span className="text-teal-200 font-bold block text-[10px]">GraphRAG</span>
                <span className="text-[9px] text-teal-300/90">Ollama Fallback</span>
              </div>
              <span className="text-teal-400 font-bold text-xs">&rarr;</span>
              <div className="p-1.5 rounded bg-purple-950/60 border border-purple-500/40 text-center">
                <span className="text-purple-300 font-bold block text-[10px]">XAI Report</span>
                <span className="text-[9px] text-purple-400/90">인과적 진단</span>
              </div>
            </div>

            {/* Visual preview: Time Series Forecast Band + Knowledge Graph Nodes */}
            <div className="mt-2.5 h-10 w-full flex items-center justify-between px-2 bg-slate-950/40 rounded-lg border border-slate-800/60">
              {/* Left: Forecast Confidence Band */}
              <div className="flex items-center gap-1.5">
                <svg className="w-24 h-8" viewBox="0 0 100 32">
                  <path
                    d="M 0,22 Q 25,18 45,20 T 70,12 T 100,8 L 100,24 T 70,26 T 45,28 Q 25,24 0,26 Z"
                    fill="rgba(20, 184, 166, 0.18)"
                  />
                  <path
                    d="M 0,24 Q 25,21 45,24 T 70,19 T 100,16"
                    fill="none"
                    stroke="#14b8a6"
                    strokeWidth="2"
                  />
                  <path
                    d="M 45,24 L 45,4"
                    stroke="rgba(255, 255, 255, 0.3)"
                    strokeDasharray="2 2"
                  />
                </svg>
                <span className="text-[9px] font-mono text-teal-400">TimesFM Forecast</span>
              </div>

              {/* Right: Knowledge Graph Connected Nodes */}
              <div className="flex items-center gap-1.5">
                <svg className="w-20 h-8" viewBox="0 0 80 32">
                  <line x1="16" y1="16" x2="40" y2="8" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.6" />
                  <line x1="16" y1="16" x2="40" y2="24" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.6" />
                  <line x1="40" y1="8" x2="68" y2="16" stroke="#8b5cf6" strokeWidth="1.5" strokeOpacity="0.6" />
                  <line x1="40" y1="24" x2="68" y2="16" stroke="#8b5cf6" strokeWidth="1.5" strokeOpacity="0.6" />
                  
                  <circle cx="16" cy="16" r="4" fill="#38bdf8" />
                  <circle cx="40" cy="8" r="4" fill="#10b981" />
                  <circle cx="40" cy="24" r="4" fill="#10b981" />
                  <circle cx="68" cy="16" r="5" fill="#a855f7" />
                </svg>
                <span className="text-[9px] font-mono text-purple-300">Neo4j Graph</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 font-mono">
            <span>Zero-shot (10%~90% CI)</span>
            <span className="text-teal-300 font-semibold">Causal Reasoning & Streamlit</span>
          </div>
        </div>
      );

    case 'library-lounge':
      return (
        <div className="w-full h-full bg-gradient-to-br from-amber-950/70 via-slate-900 to-slate-950 p-4 flex flex-col justify-between relative overflow-hidden select-none">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
              3-Stage Sanction &amp; RBAC
            </span>
            <span className="text-[10px] text-amber-400 font-mono">
              Spring Boot &amp; Thymeleaf
            </span>
          </div>

          <div className="relative z-10 my-auto py-2">
            <div className="flex items-center justify-between gap-1 text-[10px]">
              <div className="flex-1 p-1.5 rounded bg-slate-800/90 border border-slate-700 text-center">
                <span className="text-amber-300 font-bold block">Member &amp; Auth</span>
                <span className="text-[9px] text-slate-400">Real-time RBAC</span>
              </div>
              <span className="text-amber-400 font-bold">&rarr;</span>
              <div className="flex-1 p-1.5 rounded bg-amber-900/50 border border-amber-500/50 text-center shadow">
                <span className="text-amber-200 font-bold block">3-Stage Suspense</span>
                <span className="text-[9px] text-amber-300">Overdue &amp; Blind</span>
              </div>
              <span className="text-amber-400 font-bold">&rarr;</span>
              <div className="flex-1 p-1.5 rounded bg-slate-800/90 border border-slate-700 text-center">
                <span className="text-amber-300 font-bold block">FK Safe Delete</span>
                <span className="text-[9px] text-slate-400">Apache POI .xlsx</span>
              </div>
              <span className="text-amber-400 font-bold">&rarr;</span>
              <div className="p-1.5 rounded bg-emerald-950/60 border border-emerald-500/50 text-center">
                <span className="text-emerald-300 font-bold block">MySQL</span>
                <span className="text-[9px] text-emerald-400">Audit Backup</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 font-mono">
            <span>Multi-Sheet Excel &amp; Responsive UI</span>
            <span className="text-amber-300 font-semibold">63 Commits (42 PRs)</span>
          </div>
        </div>
      );

    case 'dev-doc-qa':
      return (
        <div className="w-full h-full bg-gradient-to-br from-violet-950/90 via-slate-900 to-sky-950/80 p-4 flex flex-col justify-between relative overflow-hidden select-none">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#a78bfa_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">
              pgvector RAG &amp; K-EXAONE 2.5
            </span>
            <span className="flex items-center gap-1 text-[10px] text-sky-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              AWS Cloud Native
            </span>
          </div>

          <div className="relative z-10 my-auto py-1.5">
            <div className="flex items-center justify-between gap-1 text-[10px]">
              <div className="flex-1 p-1.5 rounded bg-slate-800/90 border border-slate-700 text-center shadow">
                <span className="text-sky-300 font-bold block">React + S3</span>
                <span className="text-[9px] text-slate-400">Presigned PUT</span>
              </div>
              <span className="text-violet-400 font-bold">&rarr;</span>
              <div className="flex-1 p-1.5 rounded bg-emerald-950/60 border border-emerald-500/40 text-center shadow">
                <span className="text-emerald-300 font-bold block">Spring Boot</span>
                <span className="text-[9px] text-emerald-400/90">JWT / @Async</span>
              </div>
              <span className="text-violet-400 font-bold">&rarr;</span>
              <div className="flex-1 p-1.5 rounded bg-violet-950/70 border border-violet-500/50 text-center shadow">
                <span className="text-violet-200 font-bold block">FastAPI RAG</span>
                <span className="text-[9px] text-violet-300/90">pgvector Top-3</span>
              </div>
              <span className="text-violet-400 font-bold">&rarr;</span>
              <div className="p-1.5 rounded bg-indigo-950/70 border border-indigo-500/40 text-center shadow">
                <span className="text-indigo-200 font-bold block">K-EXAONE</span>
                <span className="text-[9px] text-indigo-300/90">5 Q&amp;A Coach</span>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-center gap-2 text-[9px] font-mono">
              <span className="px-2 py-0.5 rounded bg-slate-800/90 border border-slate-700 text-slate-300">
                ko-sroberta CPU (₩0)
              </span>
              <span className="px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/40 text-sky-300">
                Private RDS + EC2 SG
              </span>
              <span className="px-2 py-0.5 rounded bg-violet-950/60 border border-violet-500/40 text-violet-300">
                Dynamic SSH CI/CD
              </span>
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 font-mono">
            <span>Stateless Presigned Upload</span>
            <span className="text-violet-300 font-semibold">Live on AWS S3 &amp; EC2</span>
          </div>
        </div>
      );

    case 'weathercodi':
      return (
        <div className="w-full h-full bg-gradient-to-br from-sky-950/90 via-slate-900 to-cyan-950/80 p-4 flex flex-col justify-between relative overflow-hidden select-none">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
              Spring AI (Gemini) × KMA API
            </span>
            <span className="flex items-center gap-1 text-[10px] text-cyan-300 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              DB Cache &amp; Fallback
            </span>
          </div>

          <div className="relative z-10 my-auto py-1.5">
            <div className="flex items-center justify-between gap-1 text-[10px]">
              <div className="flex-1 p-1.5 rounded bg-slate-800/90 border border-slate-700 text-center shadow">
                <span className="text-amber-300 font-bold block">Onboarding</span>
                <span className="text-[9px] text-slate-400">Spec · 7Style · 5Fit</span>
              </div>
              <span className="text-sky-400 font-bold">+</span>
              <div className="flex-1 p-1.5 rounded bg-sky-950/70 border border-sky-500/40 text-center shadow">
                <span className="text-sky-300 font-bold block">KMA Cache</span>
                <span className="text-[9px] text-sky-400/90">BaseTime + MySQL</span>
              </div>
              <span className="text-sky-400 font-bold">&rarr;</span>
              <div className="flex-1 p-1.5 rounded bg-cyan-950/70 border border-cyan-500/50 text-center shadow">
                <span className="text-cyan-200 font-bold block">PromptBuilder</span>
                <span className="text-[9px] text-cyan-300/90">Strict JSON</span>
              </div>
              <span className="text-sky-400 font-bold">&rarr;</span>
              <div className="p-1.5 rounded bg-emerald-950/60 border border-emerald-500/40 text-center shadow">
                <span className="text-emerald-300 font-bold block">5-Part Coordi</span>
                <span className="text-[9px] text-emerald-400/90">Snapshot DB</span>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-center gap-2 text-[9px] font-mono">
              <span className="px-2 py-0.5 rounded bg-slate-800/90 border border-slate-700 text-slate-300">
                GlobalExceptionHandler
              </span>
              <span className="px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/40 text-sky-300">
                clamp() Responsive UI
              </span>
              <span className="px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/40 text-cyan-300">
                Selenium 8-Step E2E
              </span>
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 font-mono">
            <span>Spring Boot 4.1 &amp; Thymeleaf</span>
            <span className="text-sky-300 font-semibold">JUnit 5 + MockMvc Verified</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-500">
          Architecture Diagram
        </div>
      );
  }
};
