import React, { useState, useMemo } from 'react';
import { Eye, TrendingUp, AlertTriangle, ShieldCheck, PieChart, Users, DollarSign, EyeOff } from 'lucide-react';
import { SimulationResults, YearDatapoint } from '../types';

interface ProjectionChartProps {
  results: SimulationResults;
  delayYears: number;
}

export default function ProjectionChart({ results, delayYears }: ProjectionChartProps) {
  const [activeTab, setActiveTab] = useState<'unhoused' | 'expenditures' | 'costs-pie'>('unhoused');
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  const { timeline, summary } = results;

  // Chart canvas setup
  const width = 640;
  const height = 300;
  const paddingX = 55;
  const paddingY = 30;

  // Find max values for adaptive scaling
  const maxUnhoused = useMemo(() => {
    let max = 0;
    timeline.forEach(d => {
      max = Math.max(max, d.nothingCountMax, d.activeCountMax, d.delayCountMax);
    });
    return max || 10000;
  }, [timeline]);

  const maxCost = useMemo(() => {
    let max = 0;
    timeline.forEach(d => {
      max = Math.max(max, d.nothingCostMax, d.activeCostMax, d.delayCostMax);
    });
    return max || 10000000;
  }, [timeline]);

  // SVG coordinate projection helper
  const getCoords = (year: number, value: number, isCostVal: boolean) => {
    const maxVal = isCostVal ? maxCost : maxUnhoused;
    const x = paddingX + (year / 10) * (width - paddingX * 2);
    const y = height - paddingY - (value / maxVal) * (height - paddingY * 2);
    return { x, y };
  };

  // Build SVG Path strings for the line charts and uncertainty range ribbons
  const { lines, areas } = useMemo(() => {
    const isCost = activeTab === 'expenditures';
    
    // Arrays for path coordinates
    const nothingPoints: {x:number, y:number}[] = [];
    const activePoints: {x:number, y:number}[] = [];
    const delayPoints: {x:number, y:number}[] = [];

    const nothingUpper: {x:number, y:number}[] = [];
    const nothingLower: {x:number, y:number}[] = [];
    const activeUpper: {x:number, y:number}[] = [];
    const activeLower: {x:number, y:number}[] = [];
    const delayUpper: {x:number, y:number}[] = [];
    const delayLower: {x:number, y:number}[] = [];

    timeline.forEach((pt) => {
      const yr = pt.year;
      
      const nVal = isCost ? (pt.nothingCostMin + pt.nothingCostMax)/2 : (pt.nothingCountMin + pt.nothingCountMax)/2;
      const aVal = isCost ? (pt.activeCostMin + pt.activeCostMax)/2 : (pt.activeCountMin + pt.activeCountMax)/2;
      const dVal = isCost ? (pt.delayCostMin + pt.delayCostMax)/2 : (pt.delayCountMin + pt.delayCountMax)/2;

      nothingPoints.push(getCoords(yr, nVal, isCost));
      activePoints.push(getCoords(yr, aVal, isCost));
      delayPoints.push(getCoords(yr, dVal, isCost));

      // Ribbons boundary
      nothingUpper.push(getCoords(yr, isCost ? pt.nothingCostMax : pt.nothingCountMax, isCost));
      nothingLower.push(getCoords(yr, isCost ? pt.nothingCostMin : pt.nothingCountMin, isCost));

      activeUpper.push(getCoords(yr, isCost ? pt.activeCostMax : pt.activeCountMax, isCost));
      activeLower.push(getCoords(yr, isCost ? pt.activeCostMin : pt.activeCountMin, isCost));

      delayUpper.push(getCoords(yr, isCost ? pt.delayCostMax : pt.delayCountMax, isCost));
      delayLower.push(getCoords(yr, isCost ? pt.delayCostMin : pt.delayCountMin, isCost));
    });

    // Helper to generate path definitions
    const makeLinePath = (coords: {x:number, y:number}[]) => 
      coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');

    const makeAreaPath = (upper: {x:number, y:number}[], lower: {x:number, y:number}[]) => {
      const forward = upper.map((c) => `${c.x},${c.y}`).join(' ');
      const backward = [...lower].reverse().map((c) => `${c.x},${c.y}`).join(' ');
      return `M ${forward} L ${backward} Z`;
    };

    return {
      lines: {
        nothing: makeLinePath(nothingPoints),
        active: makeLinePath(activePoints),
        delay: makeLinePath(delayPoints)
      },
      areas: {
        nothing: makeAreaPath(nothingUpper, nothingLower),
        active: makeAreaPath(activeUpper, activeLower),
        delay: makeAreaPath(delayUpper, delayLower)
      }
    };
  }, [timeline, activeTab, maxUnhoused, maxCost]);

  // Grid line values
  const gridLines = useMemo(() => {
    const steps = 4;
    const linesArr = [];
    const isCost = activeTab === 'expenditures';
    const maxValue = isCost ? maxCost : maxUnhoused;

    for (let i = 0; i <= steps; i++) {
      const val = (maxValue / steps) * i;
      const y = height - paddingY - (val / maxValue) * (height - paddingY * 2);
      linesArr.push({ val, y });
    }
    return linesArr;
  }, [maxUnhoused, maxCost, activeTab]);

  // Pretty value formatter
  const formatYValue = (val: number) => {
    if (activeTab === 'expenditures') {
      if (val >= 1000000000) return `$${(val / 1000000000).toFixed(1)}B`;
      if (val >= 1000000) return `$${(val / 1000000).toFixed(0)}M`;
      return `$${(val / 1000).toFixed(0)}K`;
    } else {
      if (val >= 1000) return `${(val / 1000).toFixed(1)}K`;
      return Math.round(val).toString();
    }
  };

  // Year markers
  const xTicks = Array.from({ length: 11 }, (_, i) => i);

  // Retrieve hovering data
  const hoveredData = useMemo(() => {
    if (hoveredYear === null) return null;
    return timeline[hoveredYear];
  }, [hoveredYear, timeline]);

  // Format ranges nicely for tooltips
  const formatTooltipRange = (min: number, max: number, isCur: boolean) => {
    if (isCur) {
      if (min >= 1000000000) {
        return `$${(min / 1000000000).toFixed(2)}B – $${(max / 1000000000).toFixed(2)}B`;
      }
      return `$${(min / 1000000).toFixed(1)}M – $${(max / 1000000).toFixed(1)}M`;
    } else {
      if (min >= 1000) {
        return `${(min / 1000).toFixed(1)}k – ${(max / 1000).toFixed(1)}k unhoused`;
      }
      return `${Math.round(min)} – ${Math.round(max)} unhoused`;
    }
  };

  // Pie chart calculation data (expressed as percentages)
  const costDistribution = {
    nothing: { react: 100, active: 0, capital: 0 },
    active: { react: 22, active: 56, capital: 22 },
    delay: { react: 58, active: 29, capital: 13 }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5 lg:p-6 space-y-6">
      
      {/* Tab select */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-display font-bold text-slate-900 flex items-center gap-2">
            {activeTab === 'costs-pie' ? <PieChart className="w-5 h-5 text-indigo-600" /> : <Users className="w-5 h-5 text-indigo-600" />}
            Projections & Breakdown
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Compare visual trends across the decade or inspect state expenditure breakdowns.
          </p>
        </div>

        <div className="flex gap-1.5 bg-slate-50 border border-slate-200/60 p-1 rounded-xl shrink-0 self-start sm:self-center">
          <button
            onClick={() => setActiveTab('unhoused')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'unhoused'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Unhoused Paths
          </button>
          <button
            onClick={() => setActiveTab('expenditures')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'expenditures'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Annual Expenses
          </button>
          <button
            onClick={() => setActiveTab('costs-pie')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'costs-pie'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Cost Mix Chart
          </button>
        </div>
      </div>

      {/* RENDER DYNAMIC LINE CHART */}
      {activeTab !== 'costs-pie' ? (
        <div className="space-y-4">
          <div className="relative w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full min-w-[580px] h-auto overflow-visible select-none"
            >
              {/* Grid Lines */}
              {gridLines.map((line, idx) => (
                <g key={idx} className="opacity-40">
                  <line
                    x1={paddingX}
                    y1={line.y}
                    x2={width - paddingX}
                    y2={line.y}
                    stroke="#E2E8F0"
                    strokeWidth="0.8"
                    strokeDasharray={idx === 0 ? "0" : "3,3"}
                  />
                  <text
                    x={paddingX - 10}
                    y={line.y + 4}
                    textAnchor="end"
                    className="font-mono text-[10px] font-medium fill-slate-400"
                  >
                    {formatYValue(line.val)}
                  </text>
                </g>
              ))}

              {/* X Axis years */}
              {xTicks.map((yr) => {
                const x = paddingX + (yr / 10) * (width - paddingX * 2);
                return (
                  <g key={yr} className="opacity-80">
                    <line
                      x1={x}
                      y1={height - paddingY}
                      x2={x}
                      y2={height - paddingY + 5}
                      stroke="#CBD5E1"
                      strokeWidth="1"
                    />
                    <text
                      x={x}
                      y={height - paddingY + 18}
                      textAnchor="middle"
                      className="font-mono text-[10px] font-bold fill-slate-500"
                    >
                      {yr === 0 ? 'Base' : `Yr ${yr}`}
                    </text>
                  </g>
                );
              })}

              {/* Uncertainty Ribbons (Ranges) */}
              <g className="opacity-15">
                {/* Do Nothing ribbon */}
                <path d={areas.nothing} fill="#64748B" />
                {/* Delayed ribbon */}
                <path d={areas.delay} fill="#EAB308" />
                {/* Active ribbon */}
                <path d={areas.active} fill="#10B981" />
              </g>

              {/* Scenario Trend Lines */}
              <g fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {/* Do Nothing */}
                <path d={lines.nothing} stroke="#475569" className="transition-all duration-300" />
                {/* Delayed */}
                <path d={lines.delay} stroke="#D97706" className="transition-all duration-300 stroke-[3]" />
                {/* Active Now */}
                <path d={lines.active} stroke="#059669" className="transition-all duration-300" />
              </g>

              {/* Interactive Vertical Hover Bar */}
              {xTicks.map((yr) => {
                const x = paddingX + (yr / 10) * (width - paddingX * 2);
                return (
                  <rect
                    key={yr}
                    x={x - 15}
                    y={paddingY}
                    width={30}
                    height={height - paddingY * 2}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredYear(yr)}
                    onMouseLeave={() => setHoveredYear(null)}
                  />
                );
              })}

              {/* Render Hover Indicator */}
              {hoveredYear !== null && (
                <g>
                  {/* Vertical line indicator */}
                  <line
                    x1={paddingX + (hoveredYear / 10) * (width - paddingX * 2)}
                    y1={paddingY}
                    x2={paddingX + (hoveredYear / 10) * (width - paddingX * 2)}
                    y2={height - paddingY}
                    stroke="#6366F1"
                    strokeWidth="1"
                    strokeDasharray="2,2"
                    className="pointer-events-none"
                  />
                  {/* Glowing circles */}
                  {timeline[hoveredYear] && (() => {
                    const isC = activeTab === 'expenditures';
                    const yN = getCoords(hoveredYear, isC ? (timeline[hoveredYear].nothingCostMin + timeline[hoveredYear].nothingCostMax)/2 : (timeline[hoveredYear].nothingCountMin + timeline[hoveredYear].nothingCountMax)/2, isC).y;
                    const yA = getCoords(hoveredYear, isC ? (timeline[hoveredYear].activeCostMin + timeline[hoveredYear].activeCostMax)/2 : (timeline[hoveredYear].activeCountMin + timeline[hoveredYear].activeCountMax)/2, isC).y;
                    const yD = getCoords(hoveredYear, isC ? (timeline[hoveredYear].delayCostMin + timeline[hoveredYear].delayCostMax)/2 : (timeline[hoveredYear].delayCountMin + timeline[hoveredYear].delayCountMax)/2, isC).y;
                    const x = paddingX + (hoveredYear / 10) * (width - paddingX * 2);
                    return (
                      <>
                        <circle cx={x} cy={yN} r="4.5" fill="#475569" stroke="white" strokeWidth="1.5" className="shadow-xs" />
                        <circle cx={x} cy={yD} r="4.5" fill="#D97706" stroke="white" strokeWidth="1.5" className="shadow-xs" />
                        <circle cx={x} cy={yA} r="4.5" fill="#059669" stroke="white" strokeWidth="1.5" className="shadow-xs" />
                      </>
                    );
                  })()}
                </g>
              )}
            </svg>
          </div>

          {/* Interactive Legend & Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-slate-50 border border-slate-200/40 rounded-xl">
            {/* Legend: Do Nothing */}
            <div className="flex gap-2 items-start p-2 rounded-lg bg-white shadow-3xs border border-slate-100">
              <span className="w-3.5 h-1.5 rounded-full bg-slate-500 self-center shrink-0"></span>
              <div>
                <p className="text-[11px] font-bold text-slate-800">Scenario A: Do Nothing</p>
                <p className="text-[12px] font-mono font-medium text-slate-600 mt-0.5">
                  {hoveredYear !== null && hoveredData ? (
                    formatTooltipRange(
                      activeTab === 'expenditures' ? hoveredData.nothingCostMin : hoveredData.nothingCountMin,
                      activeTab === 'expenditures' ? hoveredData.nothingCostMax : hoveredData.nothingCountMax,
                      activeTab === 'expenditures'
                    )
                  ) : (
                    "Inspect on timeline hover"
                  )}
                </p>
              </div>
            </div>

            {/* Legend: Delay Action */}
            <div className="flex gap-2 items-start p-2 rounded-lg bg-white shadow-3xs border border-slate-100">
              <span className="w-3.5 h-1.5 rounded-full bg-amber-500 self-center shrink-0"></span>
              <div>
                <p className="text-[11px] font-bold text-amber-800">Scenario C: Delay {delayYears} Years</p>
                <p className="text-[12px] font-mono font-medium text-slate-600 mt-0.5">
                  {hoveredYear !== null && hoveredData ? (
                    formatTooltipRange(
                      activeTab === 'expenditures' ? hoveredData.delayCostMin : hoveredData.delayCountMin,
                      activeTab === 'expenditures' ? hoveredData.delayCostMax : hoveredData.delayCountMax,
                      activeTab === 'expenditures'
                    )
                  ) : (
                    "Inspect on timeline hover"
                  )}
                </p>
              </div>
            </div>

            {/* Legend: Active Now */}
            <div className="flex gap-2 items-start p-2 rounded-lg bg-white shadow-3xs border border-slate-100">
              <span className="w-3.5 h-1.5 rounded-full bg-emerald-550 self-center shrink-0"></span>
              <div>
                <p className="text-[11px] font-bold text-emerald-800">Scenario B: Active Now</p>
                <p className="text-[12px] font-mono font-medium text-emerald-700 mt-0.5">
                  {hoveredYear !== null && hoveredData ? (
                    formatTooltipRange(
                      activeTab === 'expenditures' ? hoveredData.activeCostMin : hoveredData.activeCountMin,
                      activeTab === 'expenditures' ? hoveredData.activeCostMax : hoveredData.activeCountMax,
                      activeTab === 'expenditures'
                    )
                  ) : (
                    "Inspect on timeline hover"
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="text-center text-[11px] text-slate-400 font-mono">
            {hoveredYear !== null ? (
              <span className="bg-indigo-50 border border-indigo-100/60 px-2.5 py-0.5 rounded-md text-indigo-700">
                Currently showing Year {hoveredYear} estimation details
              </span>
            ) : (
              "Hover across graph columns to compare detailed year-by-year ranges"
            )}
          </div>
        </div>
      ) : (
        /* RENDER PIE CHART BREAKDOWNS (Interactive Mix comparisons) */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            
            {/* Pie: Do Nothing */}
            <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-2xl space-y-4">
              <div className="text-center">
                <span className="text-xs font-bold text-slate-700 block uppercase tracking-wider">Scenario A</span>
                <span className="text-sm font-extrabold text-slate-900 font-display">Do Nothing Path</span>
              </div>

              {/* Simple horizontal stack represent pie segment */}
              <div className="space-y-2.5">
                <div className="h-6 w-full rounded-lg overflow-hidden flex bg-slate-200">
                  <div className="h-full bg-red-400 transition-all duration-300" style={{ width: '100%' }}></div>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between font-mono">
                    <span className="text-red-700">● Emergency Reaction:</span>
                    <span className="font-bold text-slate-900">100%</span>
                  </div>
                  <div className="flex justify-between font-mono text-slate-400">
                    <span>● Subsidized PSH:</span>
                    <span>0%</span>
                  </div>
                  <div className="flex justify-between font-mono text-slate-400">
                    <span>● Mobilization Tax:</span>
                    <span>0%</span>
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 leading-normal border-t border-slate-200/60 pt-2 text-center italic">
                All capital is wasted on reactive triage (ER visits, incarceration, and policing) rather than lasting housing exits.
              </p>
            </div>

            {/* Pie: Active Now */}
            <div className="bg-indigo-50/25 border border-indigo-100/30 p-4 rounded-2xl space-y-4 shadow-3xs">
              <div className="text-center">
                <span className="text-xs font-bold text-emerald-600 block uppercase tracking-wider">Scenario B</span>
                <span className="text-sm font-extrabold text-indigo-950 font-display">Active Now Path</span>
              </div>

              <div className="space-y-2.5">
                <div className="h-6 w-full rounded-lg overflow-hidden flex">
                  <div className="h-full bg-[#E24B4A] transition-all" style={{ width: '22%' }}></div>
                  <div className="h-full bg-[#1D9E75] transition-all" style={{ width: '56%' }}></div>
                  <div className="h-full bg-[#378ADD] transition-all" style={{ width: '22%' }}></div>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between font-mono text-slate-700">
                    <span className="text-red-650">● Emergency Reaction:</span>
                    <span className="font-bold">22%</span>
                  </div>
                  <div className="flex justify-between font-mono text-slate-700">
                    <span className="text-emerald-700">● Subsidized PSH:</span>
                    <span className="font-bold">56%</span>
                  </div>
                  <div className="flex justify-between font-mono text-slate-700">
                    <span className="text-blue-700">● Mobilization Tax:</span>
                    <span className="font-bold">22%</span>
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 leading-normal border-t border-slate-200/60 pt-2 text-center italic">
                Maximizes constructive investments. 56% directs toward stable preventive housing, minimizing high emergency waste.
              </p>
            </div>

            {/* Pie: Delayed */}
            <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-2xl space-y-4">
              <div className="text-center">
                <span className="text-xs font-bold text-amber-700 block uppercase tracking-wider">Scenario C</span>
                <span className="text-sm font-extrabold text-slate-900 font-display">Delayed {delayYears} Yrs</span>
              </div>

              <div className="space-y-2.5">
                <div className="h-6 w-full rounded-lg overflow-hidden flex">
                  <div className="h-full bg-[#E24B4A]" style={{ width: '58%' }}></div>
                  <div className="h-full bg-[#1D9E75]" style={{ width: '29%' }}></div>
                  <div className="h-full bg-[#378ADD]" style={{ width: '13%' }}></div>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between font-mono text-slate-700">
                    <span className="text-red-650">● Emergency Reaction:</span>
                    <span className="font-bold">58%</span>
                  </div>
                  <div className="flex justify-between font-mono text-slate-700">
                    <span className="text-emerald-700">● Subsidized PSH:</span>
                    <span className="font-bold">29%</span>
                  </div>
                  <div className="flex justify-between font-mono text-slate-700">
                    <span className="text-blue-700">● Mobilization Tax:</span>
                    <span className="font-bold">13%</span>
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 leading-normal border-t border-slate-200/60 pt-2 text-center italic">
                Delay locks in heavy emergency triage spending for the initial {delayYears} years, diminishing overall efficiency.
              </p>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
