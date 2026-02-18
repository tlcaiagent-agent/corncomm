// CornComm Mock Data — realistic Midwest corn yield data

export interface CountyData {
  county: string;
  state: string;
  fips: string;
  lat: number;
  lng: number;
  predictedYield: number; // bu/acre
  actualYield2023: number;
  historicalAvg: number;
  confidence: number; // 0-1
}

export interface StateData {
  state: string;
  abbr: string;
  avgYield: number;
  topCounty: string;
  topCountyYield: number;
  totalAcres: number;
}

export interface YearlyYield {
  year: number;
  yield: number;
}

export interface HistoricalTrend {
  state: string;
  data: YearlyYield[];
}

export interface ModelMetrics {
  rmse: number;
  r2: number;
  mae: number;
  mape: number;
  trainSize: number;
  testSize: number;
  features: number;
  lastTrained: string;
}

export interface FeatureImportance {
  feature: string;
  importance: number;
}

// --- State-level summaries ---
export const stateData: StateData[] = [
  { state: "Iowa", abbr: "IA", avgYield: 198, topCounty: "Sioux", topCountyYield: 214, totalAcres: 12900000 },
  { state: "Illinois", abbr: "IL", avgYield: 195, topCounty: "McLean", topCountyYield: 210, totalAcres: 10800000 },
  { state: "Indiana", abbr: "IN", avgYield: 186, topCounty: "Tippecanoe", topCountyYield: 202, totalAcres: 5400000 },
  { state: "Ohio", abbr: "OH", avgYield: 178, topCounty: "Darke", topCountyYield: 195, totalAcres: 3300000 },
  { state: "Minnesota", abbr: "MN", avgYield: 190, topCounty: "Redwood", topCountyYield: 208, totalAcres: 7800000 },
  { state: "Nebraska", abbr: "NE", avgYield: 192, topCounty: "Phelps", topCountyYield: 218, totalAcres: 9700000 },
  { state: "Wisconsin", abbr: "WI", avgYield: 172, topCounty: "Dane", topCountyYield: 188, totalAcres: 3900000 },
  { state: "Missouri", abbr: "MO", avgYield: 158, topCounty: "Nodaway", topCountyYield: 178, totalAcres: 3400000 },
  { state: "Kansas", abbr: "KS", avgYield: 148, topCounty: "Thomas", topCountyYield: 172, totalAcres: 5600000 },
  { state: "South Dakota", abbr: "SD", avgYield: 162, topCounty: "Minnehaha", topCountyYield: 185, totalAcres: 5800000 },
  { state: "North Dakota", abbr: "ND", avgYield: 155, topCounty: "Richland", topCountyYield: 178, totalAcres: 3600000 },
];

// --- County-level data (representative sample per state) ---
export const countyData: CountyData[] = [
  // Iowa
  { county: "Sioux", state: "Iowa", fips: "19167", lat: 43.08, lng: -96.18, predictedYield: 214, actualYield2023: 210, historicalAvg: 195, confidence: 0.92 },
  { county: "Plymouth", state: "Iowa", fips: "19149", lat: 42.74, lng: -96.22, predictedYield: 208, actualYield2023: 205, historicalAvg: 192, confidence: 0.91 },
  { county: "Kossuth", state: "Iowa", fips: "19109", lat: 43.20, lng: -94.21, predictedYield: 205, actualYield2023: 200, historicalAvg: 190, confidence: 0.89 },
  { county: "Story", state: "Iowa", fips: "19169", lat: 42.04, lng: -93.47, predictedYield: 198, actualYield2023: 195, historicalAvg: 188, confidence: 0.90 },
  { county: "Polk", state: "Iowa", fips: "19153", lat: 41.69, lng: -93.57, predictedYield: 192, actualYield2023: 188, historicalAvg: 182, confidence: 0.88 },
  { county: "Webster", state: "Iowa", fips: "19187", lat: 42.43, lng: -94.18, predictedYield: 200, actualYield2023: 196, historicalAvg: 186, confidence: 0.90 },
  // Illinois
  { county: "McLean", state: "Illinois", fips: "17113", lat: 40.49, lng: -88.85, predictedYield: 210, actualYield2023: 206, historicalAvg: 192, confidence: 0.93 },
  { county: "LaSalle", state: "Illinois", fips: "17099", lat: 41.34, lng: -89.07, predictedYield: 204, actualYield2023: 200, historicalAvg: 190, confidence: 0.91 },
  { county: "Champaign", state: "Illinois", fips: "17019", lat: 40.14, lng: -88.20, predictedYield: 206, actualYield2023: 202, historicalAvg: 191, confidence: 0.92 },
  { county: "Sangamon", state: "Illinois", fips: "17167", lat: 39.76, lng: -89.66, predictedYield: 195, actualYield2023: 190, historicalAvg: 185, confidence: 0.88 },
  { county: "DeKalb", state: "Illinois", fips: "17037", lat: 41.89, lng: -88.77, predictedYield: 202, actualYield2023: 198, historicalAvg: 189, confidence: 0.90 },
  // Indiana
  { county: "Tippecanoe", state: "Indiana", fips: "18157", lat: 40.39, lng: -86.89, predictedYield: 202, actualYield2023: 198, historicalAvg: 186, confidence: 0.91 },
  { county: "White", state: "Indiana", fips: "18181", lat: 40.75, lng: -86.87, predictedYield: 196, actualYield2023: 192, historicalAvg: 182, confidence: 0.89 },
  { county: "Benton", state: "Indiana", fips: "18007", lat: 40.61, lng: -87.32, predictedYield: 194, actualYield2023: 190, historicalAvg: 180, confidence: 0.88 },
  // Ohio
  { county: "Darke", state: "Ohio", fips: "39037", lat: 40.13, lng: -84.62, predictedYield: 195, actualYield2023: 190, historicalAvg: 178, confidence: 0.87 },
  { county: "Mercer", state: "Ohio", fips: "39107", lat: 40.54, lng: -84.64, predictedYield: 190, actualYield2023: 186, historicalAvg: 175, confidence: 0.86 },
  { county: "Hancock", state: "Ohio", fips: "39063", lat: 41.00, lng: -83.67, predictedYield: 185, actualYield2023: 180, historicalAvg: 172, confidence: 0.85 },
  // Minnesota
  { county: "Redwood", state: "Minnesota", fips: "27127", lat: 44.40, lng: -95.25, predictedYield: 208, actualYield2023: 204, historicalAvg: 190, confidence: 0.91 },
  { county: "Martin", state: "Minnesota", fips: "27091", lat: 43.68, lng: -94.55, predictedYield: 204, actualYield2023: 200, historicalAvg: 188, confidence: 0.90 },
  { county: "Blue Earth", state: "Minnesota", fips: "27013", lat: 44.03, lng: -94.07, predictedYield: 200, actualYield2023: 196, historicalAvg: 186, confidence: 0.89 },
  // Nebraska
  { county: "Phelps", state: "Nebraska", fips: "31137", lat: 40.51, lng: -99.41, predictedYield: 218, actualYield2023: 215, historicalAvg: 200, confidence: 0.93 },
  { county: "Buffalo", state: "Nebraska", fips: "31019", lat: 40.85, lng: -99.08, predictedYield: 210, actualYield2023: 206, historicalAvg: 194, confidence: 0.91 },
  { county: "Hamilton", state: "Nebraska", fips: "31059", lat: 40.88, lng: -98.02, predictedYield: 212, actualYield2023: 208, historicalAvg: 196, confidence: 0.92 },
  // Wisconsin
  { county: "Dane", state: "Wisconsin", fips: "55025", lat: 43.07, lng: -89.42, predictedYield: 188, actualYield2023: 184, historicalAvg: 172, confidence: 0.87 },
  { county: "Rock", state: "Wisconsin", fips: "55105", lat: 42.67, lng: -89.07, predictedYield: 184, actualYield2023: 180, historicalAvg: 170, confidence: 0.86 },
  // Missouri
  { county: "Nodaway", state: "Missouri", fips: "29147", lat: 40.36, lng: -94.88, predictedYield: 178, actualYield2023: 174, historicalAvg: 162, confidence: 0.84 },
  { county: "Atchison", state: "Missouri", fips: "29005", lat: 40.43, lng: -95.42, predictedYield: 172, actualYield2023: 168, historicalAvg: 158, confidence: 0.83 },
  // Kansas
  { county: "Thomas", state: "Kansas", fips: "20193", lat: 39.35, lng: -101.05, predictedYield: 172, actualYield2023: 168, historicalAvg: 155, confidence: 0.82 },
  { county: "Sherman", state: "Kansas", fips: "20181", lat: 39.35, lng: -101.72, predictedYield: 165, actualYield2023: 160, historicalAvg: 148, confidence: 0.80 },
  // South Dakota
  { county: "Minnehaha", state: "South Dakota", fips: "46099", lat: 43.67, lng: -96.79, predictedYield: 185, actualYield2023: 180, historicalAvg: 168, confidence: 0.86 },
  { county: "Lincoln", state: "South Dakota", fips: "46083", lat: 43.27, lng: -96.72, predictedYield: 182, actualYield2023: 178, historicalAvg: 166, confidence: 0.85 },
  // North Dakota
  { county: "Richland", state: "North Dakota", fips: "38077", lat: 46.26, lng: -96.95, predictedYield: 178, actualYield2023: 174, historicalAvg: 160, confidence: 0.84 },
  { county: "Cass", state: "North Dakota", fips: "38017", lat: 47.05, lng: -97.25, predictedYield: 172, actualYield2023: 168, historicalAvg: 156, confidence: 0.83 },
];

// --- Historical trends (2014-2024) ---
function generateTrend(baseYield: number, volatility: number): YearlyYield[] {
  const years = [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
  const offsets = [-12, -5, 8, 3, -2, 6, 10, -8, 2, 5, 12]; // general trend up with weather noise
  return years.map((year, i) => ({
    year,
    yield: Math.round(baseYield + offsets[i] * volatility + (i * 1.5)),
  }));
}

export const historicalTrends: HistoricalTrend[] = [
  { state: "Iowa", data: generateTrend(185, 1.1) },
  { state: "Illinois", data: generateTrend(182, 1.0) },
  { state: "Indiana", data: generateTrend(174, 1.1) },
  { state: "Ohio", data: generateTrend(168, 1.2) },
  { state: "Minnesota", data: generateTrend(178, 1.0) },
  { state: "Nebraska", data: generateTrend(180, 0.9) },
  { state: "Wisconsin", data: generateTrend(162, 1.1) },
  { state: "Missouri", data: generateTrend(148, 1.3) },
  { state: "Kansas", data: generateTrend(138, 1.4) },
  { state: "South Dakota", data: generateTrend(152, 1.2) },
  { state: "North Dakota", data: generateTrend(145, 1.3) },
];

// --- Model metrics ---
export const modelMetrics: ModelMetrics = {
  rmse: 8.42,
  r2: 0.934,
  mae: 6.18,
  mape: 3.7,
  trainSize: 45280,
  testSize: 11320,
  features: 47,
  lastTrained: "2024-12-15",
};

export const featureImportance: FeatureImportance[] = [
  { feature: "July Precipitation", importance: 0.182 },
  { feature: "August Max Temp", importance: 0.156 },
  { feature: "Soil Organic Matter", importance: 0.134 },
  { feature: "June GDD (Growing Degree Days)", importance: 0.118 },
  { feature: "July Max Temp", importance: 0.098 },
  { feature: "Planting Date", importance: 0.078 },
  { feature: "Previous Year Yield", importance: 0.065 },
  { feature: "Spring Soil Moisture", importance: 0.055 },
  { feature: "June Precipitation", importance: 0.042 },
  { feature: "Elevation", importance: 0.032 },
  { feature: "Drainage Class", importance: 0.022 },
  { feature: "Latitude", importance: 0.018 },
];

// --- Helper: mock forecast function ---
export function mockForecast(
  state: string,
  county: string,
  avgTemp: number,
  totalPrecip: number
): { predictedYield: number; confidence: number; comparison: string } {
  const stateInfo = stateData.find((s) => s.state === state);
  const base = stateInfo?.avgYield ?? 175;

  // Simple mock: temp around 78°F and precip around 14in is ideal
  const tempEffect = -0.8 * Math.pow((avgTemp - 78) / 5, 2);
  const precipEffect = -0.6 * Math.pow((totalPrecip - 14) / 4, 2);
  const predicted = Math.round(base + tempEffect + precipEffect + (Math.random() * 6 - 3));
  const confidence = Math.min(0.95, Math.max(0.65, 0.88 + tempEffect / 100 + precipEffect / 100));

  const diff = predicted - base;
  const comparison =
    diff > 5 ? `${diff} bu/acre above` : diff < -5 ? `${Math.abs(diff)} bu/acre below` : "near";

  return { predictedYield: predicted, confidence: Math.round(confidence * 100) / 100, comparison: `${comparison} state average` };
}

// All states for dropdowns
export const states = stateData.map((s) => s.state);

// Counties grouped by state
export const countiesByState: Record<string, string[]> = {};
countyData.forEach((c) => {
  if (!countiesByState[c.state]) countiesByState[c.state] = [];
  if (!countiesByState[c.state].includes(c.county)) countiesByState[c.state].push(c.county);
});
