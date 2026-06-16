import React, { useState, useMemo } from 'react';
import { Shield, LogOut, LayoutDashboard, Database, HelpCircle, FileText, Sparkles, MapPin, CalendarDays, LineChart } from 'lucide-react';
import { UserSession, SimulationResults } from './types';
import LoginScreen from './components/LoginScreen';
import SimulatorForm from './components/SimulatorForm';
import MetricCards from './components/MetricCards';
import ProjectionChart from './components/ProjectionChart';
import DataTransparency from './components/DataTransparency';
import { runProjections } from './data/homelessData';

export default function App() {
  const [session, setSession] = useState<UserSession | null>(null);
  const [selectedStates, setSelectedStates] = useState<string[]>(['CA', 'TX', 'NY']);
  const [delayYears, setDelayYears] = useState<number>(3);
  const [currentView, setCurrentView] = useState<'simulator' | 'transparency'>('simulator');

  // Recalculate projections on state selection or delay change
  const results = useMemo(() => {
    return runProjections(selectedStates, delayYears);
  }, [selectedStates, delayYears]);

  const handleSimulate = (params: { selectedStateCodes: string[]; delayYears: number }) => {
    setSelectedStates(params.selectedStateCodes);
    setDelayYears(params.delayYears);
  };

  // If the user is not logged in, render the login credential portal first
  if (!session || !session.isLoggedIn) {
    return <LoginScreen onLoginSuccess={(sess) => setSession(sess)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      
      {/* GLOBAL GOVERNMENT PORTAL HEADER */}
      <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            
            {/* Logo and App Title */}
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-amber-400 to-amber-500 text-slate-950 p-2 rounded-xl shadow-inner border border-amber-300/10">
                <Shield className="w-5 h-5 shrink-0" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-extrabold text-white tracking-tight text-lg">GovPath</span>
                  <span className="text-[10px] bg-slate-800 border border-slate-700 text-amber-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">
                    v2.4
                  </span>
                </div>
                <p className="text-[10.5px] text-slate-400 font-medium tracking-wide">
                  Homelessness Action Simulator
                </p>
              </div>
            </div>

            {/* Dashboard Tabs / Page Router */}
            <div className="hidden md:flex items-center gap-1 bg-slate-850 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setCurrentView('simulator')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                  currentView === 'simulator'
                    ? 'bg-gradient-to-r from-slate-800 to-indigo-950/40 text-amber-400 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Policy Simulator
              </button>
              <button
                onClick={() => setCurrentView('transparency')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                  currentView === 'transparency'
                    ? 'bg-gradient-to-r from-slate-800 to-indigo-950/40 text-amber-400 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                Data Transparency Tab
              </button>
            </div>

            {/* Government Session Info & Logout */}
            <div className="flex items-center gap-3.5 border-l border-slate-800 pl-4">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-200">{session.role}</p>
                <p className="text-[10px] text-slate-400 font-mono">{session.agency}</p>
              </div>
              <button
                onClick={() => setSession(null)}
                className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800/65 rounded-lg transition focus:outline-none focus:ring-1 focus:ring-amber-500"
                title="Sign Out"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* MOBILE TAB RAIL */}
      <div className="flex md:hidden bg-slate-900 border-b border-slate-800 p-2.5 gap-2 sticky top-16 z-30">
        <button
          onClick={() => setCurrentView('simulator')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg text-center transition-all cursor-pointer ${
            currentView === 'simulator'
              ? 'bg-slate-800 text-amber-400 border border-slate-700'
              : 'text-slate-400'
          }`}
        >
          Simulator
        </button>
        <button
          onClick={() => setCurrentView('transparency')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg text-center transition-all cursor-pointer ${
            currentView === 'transparency'
              ? 'bg-slate-800 text-amber-400 border border-slate-700'
              : 'text-slate-400'
          }`}
        >
          Data Transparency
        </button>
      </div>

      {/* VIEWPORT CANVAS */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* VIEW 1: POLICY SIMULATOR DASHBOARD */}
        {currentView === 'simulator' ? (
          <div className="space-y-6">
            
            {/* Header intro cards */}
            <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 rounded-2xl p-6 border border-indigo-500/10 shadow-lg text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-amber-400 tracking-wider uppercase font-mono bg-amber-550/10 border border-amber-500/20 px-2.5 py-0.5 rounded-md inline-block">
                  Congressional Planning Simulator
                </span>
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight">
                  Homeless Advocacy Evaluation Portal
                </h2>
                <p className="text-xs text-slate-300 max-w-2xl leading-normal">
                  Calculate and compare cumulative public costs and rehabilitation outcomes under three scenarios: doing nothing, implementing programs immediately, or delay action by <span className="font-semibold text-amber-300 font-mono">{delayYears} years</span>.
                </p>
              </div>
              <button
                onClick={() => setCurrentView('transparency')}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 shrink-0"
              >
                <Database className="w-3.5 h-3.5" />
                Inspect Raw Datasets
              </button>
            </div>

            {/* Main Interactive Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* SIDEBAR FOR PARAMETERS INTAKE */}
              <div className="lg:col-span-5 h-full">
                <SimulatorForm
                  onSimulate={handleSimulate}
                  initialStateCodes={selectedStates}
                />
              </div>

              {/* CORE DASHBOARD PRESENTATION PANEL */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 10-Year Summarized Metric Cards */}
                <MetricCards results={results} delayYears={delayYears} />

                {/* Graphs and Breakdown Charts */}
                <ProjectionChart results={results} delayYears={delayYears} />

                {/* Explanatory Policy Insight Card */}
                <div className="bg-indigo-50/40 rounded-2xl p-4 border border-indigo-150 flex gap-3.5 items-start">
                  <div className="bg-indigo-600/10 p-2.5 rounded-xl border border-indigo-200/50">
                    <Sparkles className="w-5 h-5 text-indigo-700 shrink-0" />
                  </div>
                  <div className="space-y-1 text-xs text-slate-700 leading-relaxed">
                    <h5 className="font-bold text-slate-900 font-display">
                      Impact Summary for Selected States: {selectedStates.join(', ')}
                    </h5>
                    <p>
                      Housing-First programs (PSH) replace expensive emergency interventions. By acting immediately, you create an estimated <strong>65% permanent decrease</strong> in total homeless numbers by year 10. Conversely, postponing action by <strong>{delayYears} years</strong> increases the structural baseline, generating a delayed tax, requiring larger long-term annual budgets, and failing thousands in the interim.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* CONTEXTUAL TRANSPARENCY PREVIEW FOOTER */}
            <div className="border-t border-slate-200 pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Current Query Source Integrity
                </span>
                <button
                  onClick={() => setCurrentView('transparency')}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-0.5"
                >
                  View full audit records &rarr;
                </button>
              </div>
              <DataTransparency />
            </div>

          </div>
        ) : (
          
          /* VIEW 2: FULL DATA TRANSPARENCY AUDIT PAGE (AS REPLICATED FROM THE REFERENCE TEMPLATE HTML) */
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4">
              <h1 className="text-2xl font-display font-bold text-slate-900 flex items-center gap-2">
                <Database className="w-6 h-6 text-indigo-600" />
                Data Transparency Dashboard
              </h1>
              <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                We are completely transparent to the policymaker about what datasets are used, how data was cleaned, what models were incorporated, and the latest revisions. Click through the audit logs below to review complete data health indicators.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentView('simulator')}
                  className="px-3.5 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition"
                >
                  &larr; Return to Simulator Panel
                </button>
              </div>
            </div>

            {/* Interactive Audit Logs Container */}
            <DataTransparency />

            {/* Extended Methodology Disclosures */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              <div className="bg-white border border-slate-200/60 p-5 rounded-2xl space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 font-mono">Stage 1</span>
                <h4 className="font-display font-semibold text-slate-900 text-sm">HUD Point-In-Time Pulls</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Baseline unhoused figures utilize raw HUD (Housing and Urban Development) Point-in-Time (PIT) Counts, adjusted for regional unsheltered ratios. This is the federal standard for planning.
                </p>
              </div>

              <div className="bg-white border border-slate-200/60 p-5 rounded-2xl space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 font-mono">Stage 2</span>
                <h4 className="font-display font-semibold text-slate-900 text-sm">Harmonization & Imputation</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Missing county fields are computed via Multivariate Imputation by Chained Equations (MICE) using regional indicators. Cleaned outputs align back to IPUMS and Census data parameters.
                </p>
              </div>

              <div className="bg-white border border-slate-200/60 p-5 rounded-2xl space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 font-mono">Stage 3</span>
                <h4 className="font-display font-semibold text-slate-900 text-sm">Projection Limits</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Projections are outputted in ranges (e.g. 5,000 to 5,500) rather than deterministic values to transparently communicate uncertainty and prevent risk overestimation.
                </p>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 GovPath Advisory Group. All projection figures are advisory and calculated for scenario modeling purposes.</p>
          <p className="mt-1">Supported by IPUMS USA, Bureau of Labor Statistics, and HUD data clearing houses.</p>
        </div>
      </footer>

    </div>
  );
}
