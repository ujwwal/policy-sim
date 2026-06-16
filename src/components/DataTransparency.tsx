import React, { useState } from 'react';
import { ShieldCheck, Info, CheckCircle2, AlertTriangle, XCircle, Database, RefreshCw, Calendar, Clock, Download, FileText, Edit, HelpCircle } from 'lucide-react';

export default function DataTransparency() {
  const [activeTab, setActiveTab] = useState<'sources' | 'drift' | 'schema' | 'log'>('sources');

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5 lg:p-6 space-y-6">
      
      {/* Header info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-lg font-display font-bold text-slate-900 flex items-center gap-2">
            <Database className="w-5 h-5 text-indigo-600 shrink-0" />
            Data Transparency & Health Audit
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Complete details on HUD records, CPS dataset versions, model cleaning routines, and drift diagnostics in real-time.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono self-start sm:self-center">
          <RefreshCw className="w-3.5 h-3.5 animate-spin-reverse text-indigo-500" />
          Last check: June 16, 2026 · 15:41 UTC
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-50 border border-slate-200/40 p-3.5 rounded-xl">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">Overall Health</p>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <p className="text-2xl font-extrabold text-amber-500 tracking-tight">74%</p>
            <span className="text-[10px] text-slate-500 font-medium">Degraded</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">2 sources need manual review</p>
        </div>

        <div className="bg-slate-50 border border-slate-200/40 p-3.5 rounded-xl">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">Sources Tracked</p>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <p className="text-2xl font-extrabold text-slate-900 tracking-tight">5</p>
            <span className="text-[10px] text-slate-500 font-medium">Active</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">3 live API · 2 static crosswalks</p>
        </div>

        <div className="bg-slate-50 border border-slate-200/40 p-3.5 rounded-xl">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">Schema Coverage</p>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <p className="text-2xl font-extrabold text-indigo-700 tracking-tight">91%</p>
            <span className="text-[10px] text-slate-500 font-medium">Completeness</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">8 / 88 fields require imputation</p>
        </div>

        <div className="bg-slate-50 border border-slate-200/40 p-3.5 rounded-xl">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">Open Issues</p>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <p className="text-2xl font-extrabold text-red-600 tracking-tight">3</p>
            <span className="text-[10px] text-slate-500 font-medium">Logged</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">1 critical codebook deviation</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 overflow-x-auto whitespace-nowrap min-w-full">
        <button
          onClick={() => setActiveTab('sources')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'sources'
              ? 'border-indigo-600 text-indigo-700 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Data Sources
        </button>
        <button
          onClick={() => setActiveTab('drift')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'drift'
              ? 'border-indigo-600 text-indigo-700 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Drift Checks
        </button>
        <button
          onClick={() => setActiveTab('schema')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'schema'
              ? 'border-indigo-600 text-indigo-700 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Database Schema
        </button>
        <button
          onClick={() => setActiveTab('log')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'log'
              ? 'border-indigo-600 text-indigo-700 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Changelog & Issues
        </button>
      </div>

      {/* Content Panels */}
      <div className="space-y-4">
        
        {/* TABS 1: SOURCES */}
        {activeTab === 'sources' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            <div className="border border-slate-250 p-4 rounded-xl bg-white space-y-3 shadow-3xs">
              <div className="flex items-center justify-between">
                <span className="font-display font-medium text-xs text-slate-900 truncate">IPUMS USA / CPS</span>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Current</span>
              </div>
              <div className="space-y-1.5 text-xs text-slate-600">
                <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" /> Pull Date: Sep 2025</p>
                <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-400" /> Next: Sep 2026</p>
                <p className="flex items-center gap-1.5 bg-slate-50 p-1.5 rounded text-[11px] font-mono"><RefreshCw className="w-3 h-3 text-indigo-500" /> API Pipeline · Auto-Refresh</p>
              </div>
            </div>

            <div className="border border-slate-250 p-4 rounded-xl bg-white space-y-3 shadow-3xs">
              <div className="flex items-center justify-between">
                <span className="font-display font-medium text-xs text-slate-900 truncate">HUD PIT Count</span>
                <span className="bg-amber-50 text-amber-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Aging</span>
              </div>
              <div className="space-y-1.5 text-xs text-slate-600">
                <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" /> Pull Date: Feb 2025</p>
                <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-400" /> Next Release: Overdue</p>
                <p className="flex items-center gap-1.5 bg-amber-50/30 p-1.5 rounded text-[11px] font-mono"><Download className="w-3 h-3 text-amber-500" /> Manual File Acquisition</p>
              </div>
            </div>

            <div className="border border-slate-250 p-4 rounded-xl bg-white space-y-3 shadow-3xs">
              <div className="flex items-center justify-between">
                <span className="font-display font-medium text-xs text-slate-900 truncate">Urban Institute</span>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Current</span>
              </div>
              <div className="space-y-1.5 text-xs text-slate-600">
                <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" /> Cited Version: 2023 Report</p>
                <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-400" /> Next Review: Jun 2027</p>
                <p className="flex items-center gap-1.5 bg-slate-50 p-1.5 rounded text-[11px] font-mono"><FileText className="w-3 h-3 text-slate-500" /> Static Reference Parameter</p>
              </div>
            </div>

            <div className="border border-slate-250 p-4 rounded-xl bg-white space-y-3 shadow-3xs">
              <div className="flex items-center justify-between">
                <span className="font-display font-medium text-xs text-slate-900 truncate">HUD ZIP Crosswalk</span>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Current</span>
              </div>
              <div className="space-y-1.5 text-xs text-slate-600">
                <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" /> Version: Q1 2026</p>
                <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-400" /> Next: Q2 2026</p>
                <p className="flex items-center gap-1.5 bg-slate-50 p-1.5 rounded text-[11px] font-mono"><Download className="w-3 h-3 text-slate-500" /> Quarterly Manual Import</p>
              </div>
            </div>

            <div className="border border-slate-250 p-4 rounded-xl bg-slate-50 border-dashed space-y-3 shadow-3xs sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between">
                <span className="font-display font-medium text-xs text-red-700 truncate">Synthetic Assumptions</span>
                <span className="bg-red-50 text-red-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Review</span>
              </div>
              <div className="space-y-1.5 text-xs text-slate-600">
                <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" /> Authored: June 2026</p>
                <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-400" /> CPI Inflation Alignment: Pending</p>
                <p className="flex items-center gap-1.5 bg-red-50/50 p-1.5 rounded text-[11px] font-mono"><Edit className="w-3 h-3 text-red-500" /> 7 Documented Assumptions</p>
              </div>
            </div>

          </div>
        )}

        {/* TABS 2: DRIFT CHECKS */}
        {activeTab === 'drift' && (
          <div className="border border-slate-200/80 rounded-xl overflow-hidden divide-y divide-slate-100 bg-white">
            
            <div className="flex items-center justify-between p-3.5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="font-semibold text-slate-800">Definition Drift — IPUMS Harmonization Check</span>
              </div>
              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-semibold px-2 py-0.5 rounded">Stable</span>
            </div>

            <div className="flex items-center justify-between p-3.5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="font-semibold text-slate-800">Geographic Drift — FIPS NHGIS Crosswalk Integrity</span>
              </div>
              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-semibold px-2 py-0.5 rounded">Stable</span>
            </div>

            <div className="flex items-center justify-between p-3.5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-2 text-xs">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 animate-pulse" />
                <span className="font-semibold text-slate-800">Population Baseline — HUD PIT Counts vs IPUMS Harmony Gap</span>
              </div>
              <span className="bg-amber-50 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded">+11% Margin Deviation</span>
            </div>

            <div className="flex items-center justify-between p-3.5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-2 text-xs">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 animate-pulse" />
                <span className="font-semibold text-slate-800">Cost Assumptions — Escalator ER Service Index</span>
              </div>
              <span className="bg-amber-50 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded">Action Required (Unadjusted for CPI)</span>
            </div>

            <div className="flex items-center justify-between p-3.5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-2 text-xs">
                <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                <span className="font-semibold text-slate-800">Schema Drift — Pandera v DDI XML Dictionary Conflict</span>
              </div>
              <span className="bg-red-50 text-red-750 text-[10px] font-bold px-2 py-0.5 rounded">Critical Schema Lockout (2 fields affected)</span>
            </div>

          </div>
        )}

        {/* TABS 3: SCHEMA */}
        {activeTab === 'schema' && (
          <div className="border border-slate-200/80 rounded-xl bg-white overflow-hidden p-4 space-y-3.5">
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-800 font-mono">year</span>
                <span className="text-slate-400">integer</span>
                <span className="text-slate-700">100% complete</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-800 font-mono">fips_county</span>
                <span className="text-slate-400">string (character-code)</span>
                <span className="text-slate-700">100% complete</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-800 font-mono">homeless_population</span>
                <span className="text-slate-400">uint64 (PIT value)</span>
                <span className="text-slate-700">97% complete</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '97%' }}></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-850 font-mono">er_cost_per_person</span>
                <span className="text-slate-400">float64 (amortized USD)</span>
                <span className="text-amber-700">78% imputed</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-850 font-mono">shelter_cost_per_bed</span>
                <span className="text-slate-400">float64 (program subsidy)</span>
                <span className="text-amber-700">82% imputed</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '82%' }}></div>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 font-medium italic pt-2">
              * Note: Fields showing below 90% completeness utilize MICE (Multivariate Imputation by Chained Equations) modeling based on similar state indicators. Imputed flags can be tracked in 'source_flag'.
            </p>
          </div>
        )}

        {/* TABS 4: CHANGELOG */}
        {activeTab === 'log' && (
          <div className="space-y-3.5 max-h-72 overflow-y-auto pr-1">
            
            <div className="flex gap-3.5 items-start p-3 bg-red-50/50 border border-red-100 rounded-xl text-xs">
              <span className="w-2.5 h-2.5 mt-1 rounded-full bg-red-500 shrink-0 animate-ping"></span>
              <div className="space-y-1">
                <p className="font-bold text-slate-900 leading-none">Pandera / DDI Codebook Mismatch</p>
                <p className="text-slate-600 leading-normal">
                  Disability_status and duration_homeless flags use alternate coding dictionaries between DDI standard codebooks and runtime schema validation tools.
                </p>
                <div className="inline-flex gap-2 text-[10px] font-bold text-slate-400 font-mono">
                  <span>Logged: Jun 16, 2026</span>
                  <span>·</span>
                  <span className="text-red-700">Priority: Critical</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3.5 items-start p-3 bg-amber-50/50 border border-amber-100 rounded-xl text-xs">
              <span className="w-2.5 h-2.5 mt-1 rounded-full bg-amber-500 shrink-0"></span>
              <div className="space-y-1">
                <p className="font-bold text-slate-900 leading-none">ER Cost Assumption Not Adjusted</p>
                <p className="text-slate-600 leading-normal">
                  Urban Institute 2023 emergency service cost parameter ($35k/year) is not CPI-adjusted to 2025 dollars, creating an estimated 6.2% downward bias in inaction outputs.
                </p>
                <div className="inline-flex gap-2 text-[10px] font-bold text-slate-400 font-mono">
                  <span>Logged: Jun 15, 2026</span>
                  <span>·</span>
                  <span className="text-amber-800">Priority: Warning</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3.5 items-start p-3 bg-amber-50/50 border border-amber-100 rounded-xl text-xs">
              <span className="w-2.5 h-2.5 mt-1 rounded-full bg-amber-400 shrink-0"></span>
              <div className="space-y-1">
                <p className="font-bold text-slate-900 leading-none">HUD Point-In-Time Counts Release Delay</p>
                <p className="text-slate-600 leading-normal">
                  Official Feb 2026 release file has not been integrated. The simulator automatically fallback-references the Feb 2025 counts as the baseline, causing up to an 18-month aging bias.
                </p>
                <div className="inline-flex gap-2 text-[10px] font-bold text-slate-400 font-mono">
                  <span>Logged: Jun 14, 2026</span>
                  <span>·</span>
                  <span>Priority: Moderate</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3.5 items-start p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl text-xs">
              <span className="w-2.5 h-2.5 mt-1 rounded-full bg-emerald-555 shrink-0"></span>
              <div className="space-y-1">
                <p className="font-bold text-slate-900 leading-none">ZIP Crosswalk Refreshed to Q1 2026</p>
                <p className="text-slate-600 leading-normal">
                  HUD geographical county-to-ZIP crosswalk code matrices compiled and integrated securely, reconciling 3 recent tract modifications.
                </p>
                <div className="inline-flex gap-2 text-[10px] font-bold text-slate-400 font-mono">
                  <span>Applied: Jun 13, 2026</span>
                  <span>·</span>
                  <span className="text-emerald-700">Resolved</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Model Transparency Box */}
      <div className="bg-slate-900 border border-slate-800 text-slate-300 p-4 rounded-xl space-y-3 text-xs">
        <span className="font-display font-semibold text-white flex items-center gap-1.5 text-sm uppercase tracking-wider">
          <Info className="w-4 h-4 text-amber-400" />
          Model Assumptions & Methodology Disclosure
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-400 leading-relaxed font-sans">
          <p>
            <strong>Growth Compounding:</strong> The "Do Nothing" scenario projects a 3.8% annual rise in unhoused populations. This is modeled against housing cost trends, rent-to-income disparity vectors, and low exit elasticity, backed by historical IPUMS/CPS surveys.
          </p>
          <p>
            <strong>Supportive Housing Costs:</strong> Permanent Supportive Housing (PSH) is modeled at program costs of $16,500/year per person, plus a first-year capital installment of $9,000 for acquisition and intake. This compares to base reactive emergency costs ($34K–$45K per unhoused person).
          </p>
        </div>
      </div>
    </div>
  );
}
