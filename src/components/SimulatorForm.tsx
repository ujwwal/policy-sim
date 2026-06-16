import React, { useState, useMemo } from 'react';
import { Search, MapPin, Check, Plus, Trash2, Sliders, CalendarDays, HelpCircle, FileBarChart2 } from 'lucide-react';
import { US_STATES_DATA } from '../data/homelessData';
import { StateData } from '../types';

interface SimulatorFormProps {
  onSimulate: (params: { selectedStateCodes: string[]; delayYears: number }) => void;
  initialStateCodes: string[];
}

export default function SimulatorForm({ onSimulate, initialStateCodes }: SimulatorFormProps) {
  const [selectedCodes, setSelectedCodes] = useState<string[]>(initialStateCodes);
  const [delayYears, setDelayYears] = useState<number>(3);
  const [searchQuery, setSearchQuery] = useState('');

  // Group states for easy regional filtering
  const regions = {
    California: ['CA'],
    'Pacific NW': ['OR', 'WA', 'AK', 'HI'],
    Southwest: ['AZ', 'NM', 'NV', 'UT', 'CO'],
    Texas: ['TX'],
    Forest: ['VT', 'ME', 'NH', 'MA', 'CT', 'RI'],
    Midwest: ['IL', 'IN', 'OH', 'MI', 'WI', 'MN', 'IA', 'MO'],
    South: ['FL', 'GA', 'SC', 'NC', 'TN', 'KY', 'AL', 'MS', 'LA', 'AR']
  };

  // Filter states based on search query
  const filteredStates = useMemo(() => {
    return US_STATES_DATA.filter((state) =>
      state.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      state.code.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleToggleState = (code: string) => {
    setSelectedCodes((prev) =>
      prev.includes(code)
        ? prev.filter((c) => c !== code)
        : [...prev, code]
    );
  };

  const selectRegion = (codes: string[]) => {
    setSelectedCodes((prev) => {
      const filtered = prev.filter((c) => !codes.includes(c));
      return [...filtered, ...codes];
    });
  };

  const deselectAll = () => {
    setSelectedCodes([]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCodes.length === 0) {
      alert("Please select at least one State to simulate.");
      return;
    }
    onSimulate({
      selectedStateCodes: selectedCodes,
      delayYears: Number(delayYears),
    });
  };

  const selectedStatesMetadata = useMemo(() => {
    return US_STATES_DATA.filter((state) => selectedCodes.includes(state.code));
  }, [selectedCodes]);

  const totalBaselineHomeless = useMemo(() => {
    return selectedStatesMetadata.reduce((acc, curr) => acc + curr.pitCount2024, 0);
  }, [selectedStatesMetadata]);

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5 lg:p-6 space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-lg font-display font-bold text-slate-900 flex items-center gap-2">
          <Sliders className="w-5 h-5 text-indigo-600 shrink-0" />
          Simulation Parameters
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Select target territories and configure action delay metrics below to launch the multi-scenario projection model.
        </p>
      </div>

      {/* State Multi-Select Area */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            1. Select Geographic Scope ({selectedCodes.length} {selectedCodes.length === 1 ? 'State' : 'States'} Selected)
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => selectRegion(['CA', 'NY', 'TX', 'FL', 'WA'])}
              className="px-2 py-1 text-[11px] font-semibold bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg transition"
            >
              Major States
            </button>
            <button
              type="button"
              onClick={() => selectRegion(US_STATES_DATA.map((s) => s.code))}
              className="px-2 py-1 text-[11px] font-semibold bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg transition"
            >
              Select All States
            </button>
            <button
              type="button"
              onClick={deselectAll}
              className="px-2 py-1 text-[11px] font-semibold hover:bg-red-50 text-red-650 hover:text-red-700 border border-slate-200 hover:border-red-200 rounded-lg transition"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Region Quick Filters */}
        <div className="flex flex-wrap gap-1.5 pb-1">
          <span className="text-[11px] text-slate-400 font-medium self-center mr-1">Region preset:</span>
          {Object.entries(regions).map(([name, codes]) => (
            <button
              key={name}
              type="button"
              onClick={() => selectRegion(codes)}
              className="px-2 py-0.5 text-[10px] bg-indigo-50/50 hover:bg-indigo-100/70 text-indigo-700 border border-indigo-100/80 rounded-md font-medium transition"
            >
              {name}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative rounded-xl shadow-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 text-sm transition-all bg-slate-50/50"
            placeholder="Search US states by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Selected Scopes Badges */}
        {selectedCodes.length > 0 && (
          <div className="flex flex-wrap gap-1.5 p-2 bg-slate-50 rounded-xl border border-dashed border-slate-200 max-h-24 overflow-y-auto">
            {selectedStatesMetadata.map((state) => (
              <span
                key={state.code}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-800 shadow-xs"
              >
                <MapPin className="w-3 h-3 text-indigo-500" />
                {state.name} ({state.code})
                <button
                  type="button"
                  onClick={() => handleToggleState(state.code)}
                  className="ml-1 text-slate-400 hover:text-red-500 focus:outline-none"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Multi-Select Box */}
        <div className="h-44 overflow-y-auto border border-slate-200 rounded-xl bg-slate-50/30">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5 p-2.5">
            {filteredStates.map((state) => {
              const isSelected = selectedCodes.includes(state.code);
              return (
                <button
                  key={state.code}
                  type="button"
                  onClick={() => handleToggleState(state.code)}
                  className={`flex items-center justify-between p-2 rounded-lg text-left text-xs font-medium border transition-all ${
                    isSelected
                      ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <span className="truncate">{state.name}</span>
                  <div className={`p-0.5 rounded-full shrink-0 ${isSelected ? 'bg-amber-400 text-slate-900' : 'bg-slate-100 text-slate-400'}`}>
                    {isSelected ? <Check className="w-2.5 h-2.5" /> : <Plus className="w-2.5 h-2.5" />}
                  </div>
                </button>
              );
            })}
            {filteredStates.length === 0 && (
              <div className="col-span-full py-6 text-center text-slate-400 text-xs font-medium">
                No territories match search terms.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delay selection */}
      <div className="space-y-3.5 bg-slate-50 p-4 rounded-2xl border border-slate-200/50">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1">
            <CalendarDays className="w-4 h-4 text-indigo-500 shrink-0" />
            2. Policy Interregnum (Action Delay X Years)
          </label>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-900 text-amber-400">
            {delayYears} Years Delay
          </span>
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          Defines the number of years the agency will <strong>do nothing</strong> before implementing systemic housing support measures. During this interregnum, homelessness levels and related policing/emergency intervention expenses accumulate heavily.
        </p>

        <div className="flex items-center gap-4">
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={delayYears}
            onChange={(e) => setDelayYears(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900 focus:outline-none"
          />
          <div className="flex gap-1.5 shrink-0">
            {[2, 3, 5, 7, 10].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setDelayYears(yr)}
                className={`w-7 h-7 text-xs font-bold rounded-lg border transition-all ${
                  delayYears === yr
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Scenario Reminder */}
      <div className="rounded-xl border border-slate-100 bg-indigo-50/30 p-3.5 space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 block">
          3 Scenarios Evaluated:
        </span>
        <ul className="text-xs text-slate-600 space-y-1.5 leading-relaxed list-disc list-inside">
          <li><strong>Scenario A: Do Nothing</strong> — Emergency and medical reaction costs continue to compound continuously.</li>
          <li><strong>Scenario B: Immediate Action</strong> — Strategic housing stabilization begins this fiscal year, saving millions.</li>
          <li><strong>Scenario C: Do It in {delayYears} Years</strong> — Postpones key infrastructure; baseline population escalates in the interim.</li>
        </ul>
      </div>

      {/* Submit Trigger */}
      <div className="pt-2">
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-md shadow-slate-900/5 hover:shadow-indigo-600/10 text-sm font-bold text-white bg-gradient-to-r from-slate-900 to-indigo-950 hover:from-slate-800 hover:to-indigo-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-950 transition-all cursor-pointer group"
        >
          <FileBarChart2 className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
          Simulate Policy Scenarios
        </button>
      </div>

      <div className="text-center">
        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">
          AGGREGATE PIT BASELINE: {totalBaselineHomeless > 0 ? `${(totalBaselineHomeless / 1000).toFixed(1)}K people` : 'Select state'}
        </p>
      </div>
    </form>
  );
}
