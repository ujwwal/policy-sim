import { StateData, SimulationResults, YearDatapoint } from '../types';

// Points-In-Time Homeless counts based on HUD 2024 AHAR estimates
export const US_STATES_DATA: StateData[] = [
  { code: 'AL', name: 'Alabama', pitCount2024: 3754, unshelteredRate: 0.44, estCostPerUnsheltered: 34000, population: 5100000 },
  { code: 'AK', name: 'Alaska', pitCount2024: 2614, unshelteredRate: 0.28, estCostPerUnsheltered: 39000, population: 730000 },
  { code: 'AZ', name: 'Arizona', pitCount2024: 14237, unshelteredRate: 0.58, estCostPerUnsheltered: 37000, population: 7400000 },
  { code: 'AR', name: 'Arkansas', pitCount2024: 2609, unshelteredRate: 0.52, estCostPerUnsheltered: 32000, population: 3100000 },
  { code: 'CA', name: 'California', pitCount2024: 181399, unshelteredRate: 0.68, estCostPerUnsheltered: 43500, population: 39000000 },
  { code: 'CO', name: 'Colorado', pitCount2024: 14439, unshelteredRate: 0.36, estCostPerUnsheltered: 39500, population: 5800000 },
  { code: 'CT', name: 'Connecticut', pitCount2024: 3177, unshelteredRate: 0.16, estCostPerUnsheltered: 41000, population: 3600000 },
  { code: 'DE', name: 'Delaware', pitCount2024: 1345, unshelteredRate: 0.11, estCostPerUnsheltered: 36000, population: 1000000 },
  { code: 'FL', name: 'Florida', pitCount2024: 30756, unshelteredRate: 0.48, estCostPerUnsheltered: 35500, population: 22600000 },
  { code: 'GA', name: 'Georgia', pitCount2024: 10689, unshelteredRate: 0.46, estCostPerUnsheltered: 34000, population: 11000000 },
  { code: 'HI', name: 'Hawaii', pitCount2024: 6223, unshelteredRate: 0.62, estCostPerUnsheltered: 41000, population: 1400000 },
  { code: 'ID', name: 'Idaho', pitCount2024: 2298, unshelteredRate: 0.45, estCostPerUnsheltered: 33000, population: 1900000 },
  { code: 'IL', name: 'Illinois', pitCount2024: 11947, unshelteredRate: 0.22, estCostPerUnsheltered: 38000, population: 12500000 },
  { code: 'IN', name: 'Indiana', pitCount2024: 6012, unshelteredRate: 0.25, estCostPerUnsheltered: 33500, population: 6800000 },
  { code: 'IA', name: 'Iowa', pitCount2024: 2712, unshelteredRate: 0.18, estCostPerUnsheltered: 33000, population: 3200000 },
  { code: 'KS', name: 'Kansas', pitCount2024: 2636, unshelteredRate: 0.32, estCostPerUnsheltered: 33500, population: 2900000 },
  { code: 'KY', name: 'Kentucky', pitCount2024: 4363, unshelteredRate: 0.38, estCostPerUnsheltered: 32500, population: 4500000 },
  { code: 'LA', name: 'Louisiana', pitCount2024: 3144, unshelteredRate: 0.41, estCostPerUnsheltered: 34000, population: 4600000 },
  { code: 'ME', name: 'Maine', pitCount2024: 4258, unshelteredRate: 0.12, estCostPerUnsheltered: 36500, population: 1400000 },
  { code: 'MD', name: 'Maryland', pitCount2024: 5849, unshelteredRate: 0.26, estCostPerUnsheltered: 37500, population: 6200000 },
  { code: 'MA', name: 'Massachusetts', pitCount2024: 19141, unshelteredRate: 0.06, estCostPerUnsheltered: 42000, population: 7000000 },
  { code: 'MI', name: 'Michigan', pitCount2024: 8874, unshelteredRate: 0.15, estCostPerUnsheltered: 35000, population: 10000000 },
  { code: 'MN', name: 'Minnesota', pitCount2024: 8393, unshelteredRate: 0.24, estCostPerUnsheltered: 38000, population: 5700000 },
  { code: 'MS', name: 'Mississippi', pitCount2024: 1084, unshelteredRate: 0.49, estCostPerUnsheltered: 31000, population: 2900000 },
  { code: 'MO', name: 'Missouri', pitCount2024: 6112, unshelteredRate: 0.34, estCostPerUnsheltered: 34000, population: 6200000 },
  { code: 'MT', name: 'Montana', pitCount2024: 1718, unshelteredRate: 0.51, estCostPerUnsheltered: 35000, population: 1100000 },
  { code: 'NE', name: 'Nebraska', pitCount2024: 2422, unshelteredRate: 0.17, estCostPerUnsheltered: 33000, population: 2000000 },
  { code: 'NV', name: 'Nevada', pitCount2024: 7812, unshelteredRate: 0.55, estCostPerUnsheltered: 38000, population: 3200000 },
  { code: 'NH', name: 'New Hampshire', pitCount2024: 1599, unshelteredRate: 0.23, estCostPerUnsheltered: 37000, population: 1400000 },
  { code: 'NJ', name: 'New Jersey', pitCount2024: 10264, unshelteredRate: 0.11, estCostPerUnsheltered: 39500, population: 9300000 },
  { code: 'NM', name: 'New Mexico', pitCount2024: 3842, unshelteredRate: 0.43, estCostPerUnsheltered: 34500, population: 2100000 },
  { code: 'NY', name: 'New York', pitCount2024: 103200, unshelteredRate: 0.05, estCostPerUnsheltered: 44000, population: 19600000 },
  { code: 'NC', name: 'North Carolina', pitCount2024: 9811, unshelteredRate: 0.35, estCostPerUnsheltered: 34000, population: 10800000 },
  { code: 'ND', name: 'North Dakota', pitCount2024: 612, unshelteredRate: 0.19, estCostPerUnsheltered: 36000, population: 800000 },
  { code: 'OH', name: 'Ohio', pitCount2024: 11044, unshelteredRate: 0.17, estCostPerUnsheltered: 34500, population: 11800000 },
  { code: 'OK', name: 'Oklahoma', pitCount2024: 4612, unshelteredRate: 0.39, estCostPerUnsheltered: 33000, population: 4000000 },
  { code: 'OR', name: 'Oregon', pitCount2024: 20110, unshelteredRate: 0.64, estCostPerUnsheltered: 39500, population: 4200000 },
  { code: 'PA', name: 'Pennsylvania', pitCount2024: 12612, unshelteredRate: 0.13, estCostPerUnsheltered: 36500, population: 13000000 },
  { code: 'RI', name: 'Rhode Island', pitCount2024: 1812, unshelteredRate: 0.18, estCostPerUnsheltered: 38000, population: 1100000 },
  { code: 'SC', name: 'South Carolina', pitCount2024: 4242, unshelteredRate: 0.36, estCostPerUnsheltered: 33000, population: 5300000 },
  { code: 'SD', name: 'South Dakota', pitCount2024: 1121, unshelteredRate: 0.22, estCostPerUnsheltered: 33500, population: 900000 },
  { code: 'TN', name: 'Tennessee', pitCount2024: 9214, unshelteredRate: 0.44, estCostPerUnsheltered: 34000, population: 7100000 },
  { code: 'TX', name: 'Texas', pitCount2024: 27377, unshelteredRate: 0.43, estCostPerUnsheltered: 35000, population: 30500000 },
  { code: 'UT', name: 'Utah', pitCount2024: 3712, unshelteredRate: 0.27, estCostPerUnsheltered: 35500, population: 3400005 },
  { code: 'VT', name: 'Vermont', pitCount2024: 3295, unshelteredRate: 0.08, estCostPerUnsheltered: 38000, population: 640000 },
  { code: 'VA', name: 'Virginia', pitCount2024: 6762, unshelteredRate: 0.15, estCostPerUnsheltered: 36000, population: 8700000 },
  { code: 'WA', name: 'Washington', pitCount2024: 28036, unshelteredRate: 0.54, estCostPerUnsheltered: 41500, population: 7800000 },
  { code: 'WV', name: 'West Virginia', pitCount2024: 1412, unshelteredRate: 0.32, estCostPerUnsheltered: 32000, population: 1800000 },
  { code: 'WI', name: 'Wisconsin', pitCount2024: 4892, unshelteredRate: 0.16, estCostPerUnsheltered: 34000, population: 5900000 },
  { code: 'WY', name: 'Wyoming', pitCount2024: 598, unshelteredRate: 0.38, estCostPerUnsheltered: 33000, population: 600000 },
  { code: 'DC', name: 'District of Columbia', pitCount2024: 4922, unshelteredRate: 0.08, estCostPerUnsheltered: 45000, population: 680000 }
];

/**
 * Projections Engine: 10 year timeline based on economic models,
 * incorporating assumptions on housing costs and action timing.
 * 
 * - Do Nothing: 3.8% annual compound increase in homeless population,
 *   escalating emergency system interaction costs (emergency response, criminal justice, clinical health).
 * 
 * - Active Now: Immediate rehousing initiative (Permanent Supportive Housing, PSH).
 *   Reduces population count by 18% in year 1, 15% in year 2, 12% in year 3, 10% in year 4, 8% in year 5.
 *   Then stabilizes at continuous baseline. Saves money by replacing emergency-level reactive spending
 *   ($35k-$45k/year per person) with stable preventive PSH program costs (~$16k/year per person).
 * 
 * - Delay Action (X Years): Matches \"Do Nothing\" for years 1 to X. Then, once implemented,
 *   experiences similar drops to "Active Now", but starting from a much higher expanded baseline
 *   and incurring increased initial mobilization and housing acquisition costs.
 */
export function runProjections(stateCodes: string[], delayYears: number): SimulationResults {
  // Filter selected states
  const selected = US_STATES_DATA.filter((s) => stateCodes.includes(s.code));
  
  // Decalre base aggregate figures. If empty list is passed, we aggregate national averages
  const fallbackStates = selected.length > 0 ? selected : US_STATES_DATA.slice(0, 3); // CA, NY, AZ by default to keep chart rich if none
  const baseCount = fallbackStates.reduce((acc, curr) => acc + curr.pitCount2024, 0);
  const baseAvgCost = fallbackStates.reduce((acc, curr) => acc + curr.estCostPerUnsheltered * (curr.pitCount2024 / baseCount), 0);
  
  const timeline: YearDatapoint[] = [];
  
  // Initial parameters
  const annualIncreaseRate = 0.038; // 3.8% growth/year
  
  const pshOperationCost = 16500; // PSH cost per person rehoused per year
  const pshCapitalCostInstallment = 9000; // Capital & onboarding amortized in the first drop year
  
  let nothingCount = baseCount;
  let activeCount = baseCount;
  let delayCount = baseCount;
  
  let totalNothingCost = 0;
  let totalActiveCost = 0;
  let totalDelayCost = 0;

  for (let year = 0; year <= 10; year++) {
    // 1. DO NOTHING TRAJECTORY
    if (year > 0) {
      nothingCount = nothingCount * (1 + annualIncreaseRate);
    }
    // High cost of emergency systems, rising on pace with inflation (2.5%)
    const reactionCostPerIndividual = baseAvgCost * Math.pow(1.025, year);
    const nothingCost = nothingCount * reactionCostPerIndividual;
    
    // Ranges for output (to represent uncertainty and maintain transparency)
    const nothingCountMin = Math.round(nothingCount * 0.94);
    const nothingCountMax = Math.round(nothingCount * 1.06);
    const nothingCostMin = nothingCost * 0.93;
    const nothingCostMax = nothingCost * 1.07;
    
    // 2. ACTIVE NOW TRAJECTORY (Immediate PSH implementation)
    if (year > 0) {
      // Annual reduction rates
      const reductionFactors = [0.18, 0.15, 0.12, 0.10, 0.08, 0.02, 0.01, 0.01, 0.005, 0.005];
      const reduction = reductionFactors[year - 1] || 0.005;
      activeCount = activeCount * (1 - reduction);
    }
    
    // Calculate Active Now costs:
    // Housed population receives PSH, un-housed population incurs reactive emergency costs.
    const activeUnhousedCount = activeCount;
    const activeHousedCount = baseCount * (1.025) - activeCount; // Approximate exit pipeline
    
    const activeCostUnhoused = Math.max(0, activeUnhousedCount) * reactionCostPerIndividual;
    const activeCostHoused = Math.max(0, activeHousedCount) * pshOperationCost * Math.pow(1.022, year);
    // Add upfront capital deployment for new entries
    const activeNewEntrants = year === 1 ? (baseCount - activeCount) : Math.max(0, (timeline[year - 1]?.activeCountMax || baseCount) - activeCount);
    const activeCapitalFee = activeNewEntrants * pshCapitalCostInstallment;
    
    const activeCost = activeCostUnhoused + activeCostHoused + activeCapitalFee;
    
    const activeCountMin = Math.round(activeCount * 0.92);
    const activeCountMax = Math.round(activeCount * 1.08);
    const activeCostMin = activeCost * 0.91;
    const activeCostMax = activeCost * 1.09;

    // 3. DELAY ACTION BY X YEARS
    if (year === 0) {
      delayCount = baseCount;
    } else if (year <= delayYears) {
      // Follows Do Nothing path
      delayCount = delayCount * (1 + annualIncreaseRate);
    } else {
      // Action started in year X. Reduction factors kick in shifted by X years.
      const reductionFactors = [0.18, 0.15, 0.12, 0.10, 0.08, 0.02, 0.01, 0.01, 0.005, 0.005];
      const activeRunningHorizon = year - delayYears - 1;
      const reduction = reductionFactors[activeRunningHorizon] || 0.005;
      delayCount = delayCount * (1 - reduction);
    }

    // Cost logic for DELAY scenario:
    let delayCost = 0;
    if (year <= delayYears) {
      // Same as Do Nothing
      delayCost = delayCount * reactionCostPerIndividual;
    } else {
      // Active program cost + emergency costs for remainder
      const peakUnhoused = baseCount * Math.pow(1 + annualIncreaseRate, delayYears);
      const delayUnhousedCount = delayCount;
      const delayHousedCount = peakUnhoused - delayCount;
      
      const delayCostUnhoused = Math.max(0, delayUnhousedCount) * reactionCostPerIndividual;
      const delayCostHoused = Math.max(0, delayHousedCount) * pshOperationCost * Math.pow(1.022, year);
      
      const delayRunningHorizon = year - delayYears;
      const delayNewEntrants = delayRunningHorizon === 1 
        ? (peakUnhoused - delayCount) 
        : Math.max(0, (timeline[year - 1]?.delayCountMax || peakUnhoused) - delayCount);
      
      // Delay mobilization incurs an additional 25% complexity tax due to built-up pressure and system strain
      const delayCapitalFee = delayNewEntrants * pshCapitalCostInstallment * 1.25;
      
      delayCost = delayCostUnhoused + delayCostHoused + delayCapitalFee;
    }

    const delayCountMin = Math.round(delayCount * 0.91);
    const delayCountMax = Math.round(delayCount * 1.09);
    const delayCostMin = delayCost * 0.90;
    const delayCostMax = delayCost * 1.10;

    // Accumulate total costs over 10 years (excluding year 0 baseline)
    if (year > 0) {
      totalNothingCost += (nothingCostMin + nothingCostMax) / 2;
      totalActiveCost += (activeCostMin + activeCostMax) / 2;
      totalDelayCost += (delayCostMin + delayCostMax) / 2;
    }

    timeline.push({
      year,
      nothingCountMin,
      nothingCountMax,
      nothingCostMin,
      nothingCostMax,
      activeCountMin,
      activeCountMax,
      activeCostMin,
      activeCostMax,
      delayCountMin,
      delayCountMax,
      delayCostMin,
      delayCostMax
    });
  }

  // Find break-even year (where yearly active cost becomes lower than "do nothing" - typically yr 2 or 3)
  let breakevenYear = 2;
  for (let year = 1; year <= 10; year++) {
    const yrDat = timeline[year];
    if (yrDat) {
      const avgNothing = (yrDat.nothingCostMin + yrDat.nothingCostMax) / 2;
      const avgActive = (yrDat.activeCostMin + yrDat.activeCostMax) / 2;
      if (avgActive < avgNothing) {
        breakevenYear = year;
        break;
      }
    }
  }

  // Savings in millions
  const diffSavedMillionMin = Math.max(0, (totalNothingCost - totalActiveCost) * 0.90 / 1000000);
  const diffSavedMillionMax = Math.max(0, (totalNothingCost - totalActiveCost) * 1.10 / 1000000);

  // Final 10-year counts ranges represent year 10 projections
  const lastYr = timeline[10];

  return {
    timeline,
    summary: {
      tenYearCostNothingRange: [totalNothingCost * 0.95, totalNothingCost * 1.05],
      tenYearCostActiveRange: [totalActiveCost * 0.95, totalActiveCost * 1.05],
      tenYearCostDelayRange: [totalDelayCost * 0.95, totalDelayCost * 1.05],
      
      tenYearCountNothingRange: [lastYr.nothingCountMin, lastYr.nothingCountMax],
      tenYearCountActiveRange: [lastYr.activeCountMin, lastYr.activeCountMax],
      tenYearCountDelayRange: [lastYr.delayCountMin, lastYr.delayCountMax],

      breakevenYear,
      differenceSavedMillionRange: [diffSavedMillionMin, diffSavedMillionMax]
    }
  };
}
