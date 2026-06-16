import React from 'react';
import { ArrowDownRight, TrendingUp, AlertTriangle, PiggyBank, Sparkles, AlertCircle } from 'lucide-react';
import { SimulationResults } from '../types';

interface MetricCardsProps {
  results: SimulationResults;
  delayYears: number;
}

export default function MetricCards({ results, delayYears }: MetricCardsProps) {
  const { summary } = results;

  // Pretty pricing ranges
  const formatMilliRange = (range: [number, number]): string => {
    const min = range[0] / 1000000;
    const max = range[1] / 1000000;
    if (min >= 1000) {
      return `$${(min / 1000).toFixed(2)}B to $${(max / 1000).toFixed(2)}B`;
    }
    return `$${Math.round(min)}M to $${Math.round(max)}M`;
  };

  const formatCountRange = (range: [number, number]): string => {
    if (range[0] >= 1000) {
      return `${(range[0] / 1000).toFixed(1)}k to ${(range[1] / 1000).toFixed(1)}k people`;
    }
    return `${Math.round(range[0])} to ${Math.round(range[1])} people`;
  };

  // Calculate the delay scenario cost penalty compared to immediate action
  const minDelayLoss = Math.max(0, (summary.tenYearCostDelayRange[0] - summary.tenYearCostActiveRange[1]) / 1000000);
  const maxDelayLoss = Math.max(0, (summary.tenYearCostDelayRange[1] - summary.tenYearCostActiveRange[0]) / 1000000);

  // Formatting helper for generic millions
  const formatValueMil = (vMin: number, vMax: number): string => {
    if (vMin >= 1000) {
      return `$${(vMin / 1000).toFixed(2)}B to $${(vMax / 1000).toFixed(2)}B`;
    }
    return `$${Math.round(vMin)}M to $${Math.round(vMax)}M`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      
      {/* 1. SAVINGS CARD */}
      <div className="bg-slate-900 rounded-2xl p-5 border border-amber-500/20 shadow-lg text-white flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Sparkles className="w-24 h-24 text-amber-400" />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 bg-amber-550/10 px-2.5 py-1 rounded-lg">
              <Sparkles className="w-3.5 h-3.5" />
              Policy Recommendation
            </span>
            <span className="text-xs text-slate-400">Immediate Action</span>
          </div>
          
          <h4 className="text-sm font-semibold text-slate-300 mt-4 leading-relaxed">
            Fiscal Savings (10-Year Horizon)
          </h4>
          <p className="text-2xl md:text-3xl font-display font-extrabold text-white mt-1 leading-none tracking-tight">
            {formatValueMil(summary.differenceSavedMillionRange[0], summary.differenceSavedMillionRange[1])}
          </p>
          <p className="text-xs text-amber-200 mt-2.5 leading-relaxed">
            Displacing reactive emergency interventions with Permanent Supportive Housing (PSH) delivers positive ROI, achieving complete break-even in approximately <strong className="text-white font-bold">{summary.breakevenYear} fiscal years</strong>.
          </p>
        </div>
        
        <div className="border-t border-slate-800/80 mt-4 pt-3 flex items-center gap-2 text-[11px] text-slate-400 font-mono">
          <PiggyBank className="w-3.5 h-3.5 text-emerald-400" />
          ACCUMULATIVE RESTRUCTURING ADVANTAGE
        </div>
      </div>

      {/* 2. INACTION PENALTY CARD */}
      <div className="bg-white rounded-2xl p-5 border border-red-100 shadow-sm flex flex-col justify-between group">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 flex items-center gap-1 bg-red-50 px-2.5 py-1 rounded-lg">
              <AlertTriangle className="w-3.5 h-3.5" />
              Delay Surcharge (Delayed by {delayYears} years)
            </span>
            <span className="text-xs text-slate-500 font-medium">Inaction Tax</span>
          </div>

          <h4 className="text-sm font-semibold text-slate-700 mt-4 leading-relaxed">
            Extra Cost of Delayed Action
          </h4>
          <p className="text-2xl md:text-3xl font-display font-extrabold text-red-700 mt-1 leading-none tracking-tight">
            {formatValueMil(minDelayLoss, maxDelayLoss)}
          </p>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            Postponing the program builds massive structural deficits. During the {delayYears}-year delay, you are paying critical emergency rates to triage an expanding, untreated unhoused population.
          </p>
        </div>

        <div className="border-t border-slate-100 mt-4 pt-3 flex items-center gap-2 text-[11px] text-slate-400 font-mono">
          <AlertCircle className="w-3.5 h-3.5 text-red-500" />
          ESTIMATED DELAYED CAPACITY DEFICIT
        </div>
      </div>

      {/* 3. HUMAN OUTCOME RANGE */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between md:col-span-2 lg:col-span-1">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-1 bg-indigo-50 px-2.5 py-1 rounded-lg">
              <ArrowDownRight className="w-3.5 h-3.5" />
              Projected Shelter Deficit
            </span>
            <span className="text-xs text-slate-500 font-medium font-mono">Year 10 Outcome</span>
          </div>

          <h4 className="text-sm font-semibold text-slate-700 mt-4 leading-relaxed">
            Unsheltered Population Comparison
          </h4>
          
          <div className="mt-3.5 space-y-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">If We Do Nothing:</span>
              <span className="font-bold text-slate-900 border-b border-dashed border-red-200 text-right">
                {formatCountRange(summary.tenYearCountNothingRange)}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">If We Act Now:</span>
              <span className="font-semibold text-emerald-600 border-b border-dashed border-emerald-100 text-right">
                {formatCountRange(summary.tenYearCountActiveRange)}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">Delay {delayYears} Years:</span>
              <span className="font-semibold text-amber-600 border-b border-dashed border-amber-100 text-right">
                {formatCountRange(summary.tenYearCountDelayRange)}
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 mt-4 pt-4 text-xs text-slate-500 leading-normal flex items-start gap-1 p-0.5">
          <TrendingUp className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          Projections represent Point-in-Time metrics at Year 10. Ranges represent 95% Confidence Interval (CI) variances.
        </div>
      </div>

    </div>
  );
}
