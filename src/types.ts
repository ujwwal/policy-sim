/**
 * Types for the Homelessness Action Dashboard
 */

export interface StateData {
  code: string;
  name: string;
  pitCount2024: number; // Point-in-Time overall homeless count
  unshelteredRate: number; // fraction e.g. 0.68 for CA
  estCostPerUnsheltered: number; // base reaction cost, e.g. 35000 to 45000
  population: number; // overall state population
}

export interface SimulationParams {
  selectedStateCodes: string[];
  delayYears: number;
}

export interface YearDatapoint {
  year: number;
  // Scenario 1: Do Nothing
  nothingCountMin: number;
  nothingCountMax: number;
  nothingCostMin: number;
  nothingCostMax: number;

  // Scenario 2: Active Now
  activeCountMin: number;
  activeCountMax: number;
  activeCostMin: number;
  activeCostMax: number;

  // Scenario 3: Delay Action
  delayCountMin: number;
  delayCountMax: number;
  delayCostMin: number;
  delayCostMax: number;
}

export interface SimulationResults {
  timeline: YearDatapoint[];
  summary: {
    tenYearCostNothingRange: [number, number];
    tenYearCostActiveRange: [number, number];
    tenYearCostDelayRange: [number, number];
    
    tenYearCountNothingRange: [number, number];
    tenYearCountActiveRange: [number, number];
    tenYearCountDelayRange: [number, number];

    breakevenYear: number;
    differenceSavedMillionRange: [number, number];
  };
}

export interface UserSession {
  email: string;
  agency: string;
  role: string;
  isLoggedIn: boolean;
}
