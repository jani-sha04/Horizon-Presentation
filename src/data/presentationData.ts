export const TEAM_INFO = {
  presentedTo: 'Dr. Anshu Sharma',
  teamMembers: [
    'Rai Jyothi Kumar',
    'Shanmukh Reddy',
    'Chakali Hareesh',
    'Kusumitha Kuppala',
    'Chinni Janisha',
    'N Bhupendra',
  ],
  department: 'Department of Computer Science and Engineering',
  institution: 'Lovely Professional University, Phagwara, Punjab, India',
};

export interface SlideMeta {
  id: number;
  act: string;
  shortTitle: string;
  title: string;
  presenterNotes: string;
}

export const SLIDES_META: SlideMeta[] = [
  {
    id: 1,
    act: 'ACT I · OPENING',
    shortTitle: 'The World Needs a Warning',
    title: 'HORIZON: Global Disaster Intelligence',
    presenterNotes:
      'Welcome Dr. Anshu Sharma and the audience. Introduce Horizon — our dual-mode web platform designed to unify real-time public disaster alerts and scientific disaster analysis. Click "Start Presentation" to begin.',
  },
  {
    id: 2,
    act: 'ACT I · THE PROBLEM',
    shortTitle: 'Fragmented Information',
    title: 'Disaster Information Is Fragmented',
    presenterNotes:
      'Highlight the human scale: ~7,300 major disaster events and ~1.23 million deaths between 2000 and 2019. Emphasize that data exists across USGS, GDACS, NOAA, and historical archives, but is scattered across formats and separated between public safety and scientific research. Toggle the map view to show unification.',
  },
  {
    id: 3,
    act: 'ACT II · THE SOLUTION',
    shortTitle: 'One Platform, Two Perspectives',
    title: 'Introducing Horizon: Dual-Mode Architecture',
    presenterNotes:
      'Demonstrate the core innovation by switching live between Civilian Mode (simplified alerts, emergency contacts, safety guidance, environmental indicators) and Scientific Mode (historical records, filters, statistical trends, and six scientific calculators).',
  },
  {
    id: 4,
    act: 'ACT II · HAZARD COVERAGE',
    shortTitle: 'Five Core Hazards',
    title: 'Global Disaster Monitoring: Five Hazards',
    presenterNotes:
      'Click each of the five hazards (Earthquake, Flood, Cyclone, Volcano, Tsunami) to show its dedicated geospatial visualization. Explicitly note that Horizon aggregates official classifications from public feeds rather than inventing its own warnings.',
  },
  {
    id: 5,
    act: 'ACT III · ARCHITECTURE',
    shortTitle: 'System Architecture',
    title: 'Three-Layer Aggregation Pipeline',
    presenterNotes:
      'Walk through Layer 1 (External Sources like USGS, GDACS, NASA EONET, NOAA, PTWC, IMD, Open-Meteo), Layer 2 (Backend normalisation, GeoJSON standardisation, deduplication, caching, REST API), and Layer 3 (Dual-mode Frontend). Explain why standardisation and caching ensure fast, reliable delivery.',
  },
  {
    id: 6,
    act: 'ACT III · CIVILIAN MODE',
    shortTitle: 'From Alert to Action',
    title: 'Civilian Mode: Public Safety & Guidance',
    presenterNotes:
      'Show how an ordinary citizen uses Horizon: select a country to view local emergency contacts, inspect global environmental indicators (temperature extremes, sea-level, ozone), and click any hazard to view Before, During, and After safety guidance from the paper.',
  },
  {
    id: 7,
    act: 'ACT III · SCIENTIFIC MODE',
    shortTitle: 'Turning Disasters into Data',
    title: 'Scientific Mode: Historical Exploration',
    presenterNotes:
      'Demonstrate the research dashboard: filter historical records curated from EM-DAT, GDIS, NOAA, and Kaggle collections by type, country, year range, and severity. Scrub the historical timeline and demonstrate the working CSV export.',
  },
  {
    id: 8,
    act: 'ACT IV · SCIENTIFIC TOOLS',
    shortTitle: 'Six Scientific Calculators',
    title: 'Interactive Disaster Physics & Hydrology',
    presenterNotes:
      'Walk through the six interactive calculators using the paper’s worked examples (e.g., M6.0 vs M7.0 energy, 84 km epicentre distance, 84.1 min vs 376 min tsunami arrival, 59.3 m³/s flood discharge, 83.4 m³/s peak runoff, 100 kt cyclone). Clarify these are educational and illustrative.',
  },
  {
    id: 9,
    act: 'ACT IV · EARLY WARNING',
    shortTitle: 'Detecting vs Forecasting',
    title: 'Observed Detection vs Weather Forecasting',
    presenterNotes:
      'Contrast the left panel (Detection of ongoing events like earthquakes from external feeds) with the right panel (48-hour hourly weather-driven forecast layer with rain probability ≥ 70% and wind gusts ≥ 60 km/h). Emphasize that earthquakes cannot be reliably forecast.',
  },
  {
    id: 10,
    act: 'ACT IV · VALIDATION',
    shortTitle: 'Results & Evaluation Targets',
    title: 'Scientific Validation & Benchmark Targets',
    presenterNotes:
      'Present the validated calculator curves: 1 magnitude unit = ~31.6× energy release, and tsunami travel time vs ocean depth. Clearly state that the SUS (82/100), 90% task completion, 8s freshness, 450ms API, and 5s mobile load are Evaluation Targets in the paper’s plan, not measured results.',
  },
  {
    id: 11,
    act: 'ACT V · IMPACT & FUTURE',
    shortTitle: 'Limitations & Future Scope',
    title: 'Honest Limitations & Resilience Roadmap',
    presenterNotes:
      'Acknowledge limitations candidly: API dependency, contact maintenance, approximate calculators, non-replacement of official authorities, pending usability evaluation, and earthquake unpredictability. Then present future work: location-based alerts, multilingual support, offline guidance, landslide & heat calculators.',
  },
  {
    id: 12,
    act: 'ACT V · CONCLUSION',
    shortTitle: 'Conclusion & Thank You',
    title: 'From Global Data to Disaster Intelligence',
    presenterNotes:
      'Summarize Horizon’s three contributions: unified real-time disaster information, public safety guidance, and scientific analysis. Thank Dr. Anshu Sharma and open the floor for Questions & Discussion.',
  },
];

export type HazardType = 'earthquake' | 'flood' | 'cyclone' | 'volcano' | 'tsunami';

export interface HazardDetail {
  id: HazardType;
  label: string;
  color: string;
  badgeClass: string;
  source: string;
  sampleLocation: string;
  lat: number;
  lon: number;
  metrics: { label: string; value: string }[];
  description: string;
  safety: {
    coreRule: string;
    before: string;
    during: string;
    after: string;
  };
}

export const HAZARDS_DATA: Record<HazardType, HazardDetail> = {
  earthquake: {
    id: 'earthquake',
    label: 'Earthquake',
    color: '#ef4444',
    badgeClass: 'bg-red-500/20 text-red-300 border-red-500/40',
    source: 'USGS / GDACS',
    sampleLocation: 'Offshore Honshu, Japan (Illustrative)',
    lat: 38.3,
    lon: 142.4,
    metrics: [
      { label: 'Magnitude', value: 'M 6.8 (Illustrative)' },
      { label: 'Focal Depth', value: '24 km' },
      { label: 'Alert State', value: 'Red · Observed' },
    ],
    description:
      'Displays observed seismic epicentres, magnitude, and depth aggregated from official seismic feeds without predicting future quakes.',
    safety: {
      coreRule: 'Drop, cover and hold on.',
      before: 'Secure heavy furniture, identify safe spots under sturdy tables, and prepare an emergency go-bag.',
      during: 'Drop to your hands and knees, cover your head and neck, and hold on until shaking stops.',
      after: 'Expect aftershocks, inspect for gas or structural hazards, and follow official local advisories.',
    },
  },
  flood: {
    id: 'flood',
    label: 'Flood',
    color: '#38bdf8',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    source: 'GDACS / Open-Meteo',
    sampleLocation: 'Brahmaputra Basin, Assam (Illustrative)',
    lat: 26.2,
    lon: 91.7,
    metrics: [
      { label: 'Basin Stage', value: '+2.4 m Above Normal' },
      { label: 'Rain Prob.', value: '82% (48h Forecast)' },
      { label: 'Alert State', value: 'Orange · Warning' },
    ],
    description:
      'Combines basin flood alerts with short-term precipitation forecasts to highlight expanding river corridors and inundation zones.',
    safety: {
      coreRule: 'Move to higher ground. Never walk or drive through floodwater.',
      before: 'Clear drainage channels, elevate valuables, and monitor local hydrological alerts.',
      during: 'Move immediately to higher ground. Avoid walking or driving through moving floodwater.',
      after: 'Avoid contaminated water, watch for downed power lines, and wait for official clearance.',
    },
  },
  cyclone: {
    id: 'cyclone',
    label: 'Cyclone',
    color: '#f97316',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    source: 'IMD / NOAA / GDACS',
    sampleLocation: 'Bay of Bengal (Illustrative)',
    lat: 16.5,
    lon: 85.2,
    metrics: [
      { label: 'Sustained Wind', value: '100 kt (IMD Cat)' },
      { label: 'Classification', value: 'Extremely Severe' },
      { label: 'Alert State', value: 'Red · Tracked' },
    ],
    description:
      'Tracks rotating tropical systems, official IMD/NOAA intensity classifications, and projected storm corridors.',
    safety: {
      coreRule: 'Follow evacuation instructions and secure loose objects.',
      before: 'Trim weak branches, secure loose outdoor objects, board windows, and charge backup power.',
      during: 'Stay indoors away from windows, follow evacuation orders, and monitor official updates.',
      after: 'Wait for official all-clear; beware of storm surge flooding and damaged electrical infrastructure.',
    },
  },
  volcano: {
    id: 'volcano',
    label: 'Volcano',
    color: '#fb923c',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    source: 'NASA EONET / GDACS',
    sampleLocation: 'Mount Semeru, Indonesia (Illustrative)',
    lat: -8.1,
    lon: 112.9,
    metrics: [
      { label: 'Activity', value: 'Ash Plume Advisory' },
      { label: 'Exclusion Zone', value: '5 km Radius' },
      { label: 'Alert State', value: 'Orange · Active' },
    ],
    description:
      'Visualizes active volcanic advisories, ash plume alerts, and exclusion perimeters from NASA EONET and geological observatories.',
    safety: {
      coreRule: 'Stay indoors during ashfall and follow exclusion zones.',
      before: 'Keep N95 masks, goggles, and emergency water supplies ready if living near active cones.',
      during: 'Stay indoors during ashfall, seal doors and windows, and strictly respect official exclusion zones.',
      after: 'Clear roofs of heavy ash safely, wear respiratory protection, and avoid river valleys prone to lahars.',
    },
  },
  tsunami: {
    id: 'tsunami',
    label: 'Tsunami',
    color: '#22d3ee',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    source: 'PTWC / NOAA',
    sampleLocation: 'Sumatra Trench, Indian Ocean (Illustrative)',
    lat: 2.5,
    lon: 95.8,
    metrics: [
      { label: 'Wave Speed', value: '~713 km/h (Deep)' },
      { label: 'Est. Arrival', value: '84.1 min @ 1,000 km' },
      { label: 'Alert State', value: 'Red · Coastal Watch' },
    ],
    description:
      'Maps tsunami watch zones and wave propagation from Pacific Tsunami Warning Center and NOAA coastal bulletins.',
    safety: {
      coreRule: 'Move to high ground after strong coastal shaking or an official warning.',
      before: 'Know your local coastal evacuation routes and designated high-ground assembly points.',
      during: 'Move immediately to high ground or inland after strong coastal shaking or an official warning.',
      after: 'Stay away from the coast until authorities cancel the warning; later waves can be larger.',
    },
  },
};

export interface CountryEmergency {
  code: string;
  name: string;
  lat: number;
  lon: number;
  general: string;
  police: string;
  ambulance: string;
  fire: string;
  disasterHelpline: string;
  agency: string;
}

export const COUNTRIES_EMERGENCY: CountryEmergency[] = [
  {
    code: 'IN',
    name: 'India',
    lat: 22.5,
    lon: 79.0,
    general: '112',
    police: '100 / 112',
    ambulance: '108 / 102',
    fire: '101',
    disasterHelpline: '1078 (NDMA) / 1070',
    agency: 'NDMA & IMD',
  },
  {
    code: 'JP',
    name: 'Japan',
    lat: 36.2,
    lon: 138.2,
    general: '110 / 119',
    police: '110',
    ambulance: '119',
    fire: '119',
    disasterHelpline: '171 (Disaster Voice)',
    agency: 'JMA (Japan Meteorological Agency)',
  },
  {
    code: 'US',
    name: 'United States',
    lat: 38.5,
    lon: -97.0,
    general: '911',
    police: '911',
    ambulance: '911',
    fire: '911',
    disasterHelpline: '1-800-621-3362 (FEMA)',
    agency: 'USGS / NOAA / FEMA',
  },
  {
    code: 'ID',
    name: 'Indonesia',
    lat: -2.5,
    lon: 118.0,
    general: '112',
    police: '110',
    ambulance: '118 / 119',
    fire: '113',
    disasterHelpline: '117 (BNPB)',
    agency: 'BMKG & BNPB',
  },
  {
    code: 'PH',
    name: 'Philippines',
    lat: 12.8,
    lon: 121.8,
    general: '911',
    police: '911 / 117',
    ambulance: '911',
    fire: '911',
    disasterHelpline: '(02) 8911-5061 (NDRRMC)',
    agency: 'PHIVOLCS & PAGASA',
  },
];

export interface HistoricalRecord {
  id: string;
  year: number;
  type: HazardType;
  country: string;
  region: string;
  lat: number;
  lon: number;
  severity: string;
  magnitudeNum: number;
  affected: string;
  source: 'EM-DAT' | 'GDIS' | 'NOAA' | 'Kaggle';
}

export const HISTORICAL_RECORDS: HistoricalRecord[] = [
  {
    id: 'REC-2004-TSU',
    year: 2004,
    type: 'tsunami',
    country: 'Indonesia',
    region: 'Indian Ocean / Sumatra',
    lat: 3.3,
    lon: 95.9,
    severity: 'M 9.1 · Extreme',
    magnitudeNum: 9.1,
    affected: 'Regional Basin-Wide',
    source: 'NOAA',
  },
  {
    id: 'REC-2008-CYC',
    year: 2008,
    type: 'cyclone',
    country: 'Myanmar',
    region: 'Irrawaddy Delta',
    lat: 16.0,
    lon: 95.0,
    severity: 'Cat 4 · Severe',
    magnitudeNum: 8.2,
    affected: '2.4M+ Affected',
    source: 'EM-DAT',
  },
  {
    id: 'REC-2010-FLD',
    year: 2010,
    type: 'flood',
    country: 'Pakistan',
    region: 'Indus River Basin',
    lat: 28.5,
    lon: 69.5,
    severity: 'Basin-Scale Flood',
    magnitudeNum: 7.8,
    affected: '20M+ Affected',
    source: 'GDIS',
  },
  {
    id: 'REC-2011-EQ',
    year: 2011,
    type: 'earthquake',
    country: 'Japan',
    region: 'Tohoku Offshore',
    lat: 38.3,
    lon: 142.4,
    severity: 'M 9.0 · Great',
    magnitudeNum: 9.0,
    affected: 'Coastal & Regional',
    source: 'NOAA',
  },
  {
    id: 'REC-2013-CYC',
    year: 2013,
    type: 'cyclone',
    country: 'Philippines',
    region: 'Visayas (Haiyan)',
    lat: 11.2,
    lon: 125.0,
    severity: 'Super Typhoon',
    magnitudeNum: 8.9,
    affected: '16M+ Affected',
    source: 'EM-DAT',
  },
  {
    id: 'REC-2015-EQ',
    year: 2015,
    type: 'earthquake',
    country: 'Nepal',
    region: 'Gorkha / Kathmandu',
    lat: 28.2,
    lon: 84.7,
    severity: 'M 7.8 · Major',
    magnitudeNum: 7.8,
    affected: '8M+ Affected',
    source: 'GDIS',
  },
  {
    id: 'REC-2018-VOL',
    year: 2018,
    type: 'volcano',
    country: 'Indonesia',
    region: 'Anak Krakatau',
    lat: -6.1,
    lon: 105.4,
    severity: 'VEI 3–4 · Eruption',
    magnitudeNum: 6.5,
    affected: 'Sunda Strait',
    source: 'NOAA',
  },
  {
    id: 'REC-2019-CYC',
    year: 2019,
    type: 'cyclone',
    country: 'India',
    region: 'Odisha Coast (Fani)',
    lat: 19.8,
    lon: 85.8,
    severity: 'Extremely Severe',
    magnitudeNum: 7.6,
    affected: '1.2M+ Evacuated',
    source: 'Kaggle',
  },
  {
    id: 'REC-2020-FLD',
    year: 2020,
    type: 'flood',
    country: 'India',
    region: 'Assam / Brahmaputra',
    lat: 26.4,
    lon: 92.9,
    severity: 'High Monsoon Flood',
    magnitudeNum: 6.9,
    affected: '5M+ Affected',
    source: 'EM-DAT',
  },
  {
    id: 'REC-2022-VOL',
    year: 2022,
    type: 'volcano',
    country: 'Tonga',
    region: 'Hunga Tonga-Hunga Haʻapai',
    lat: -20.5,
    lon: -175.4,
    severity: 'VEI 5 · Submarine',
    magnitudeNum: 8.5,
    affected: 'Pacific-Wide',
    source: 'NOAA',
  },
];

export const HISTORICAL_TREND_DATA = [
  { period: '2000–03', earthquakes: 124, floods: 610, cyclones: 390, other: 195 },
  { period: '2004–07', earthquakes: 138, floods: 745, cyclones: 425, other: 210 },
  { period: '2008–11', earthquakes: 130, floods: 710, cyclones: 405, other: 225 },
  { period: '2012–15', earthquakes: 118, floods: 685, cyclones: 395, other: 215 },
  { period: '2016–19', earthquakes: 122, floods: 760, cyclones: 430, other: 230 },
];

export const EVALUATION_TARGETS = [
  { metric: 'System Usability Scale (SUS)', target: '82 / 100', note: 'Target user experience score' },
  { metric: 'Task Completion Rate', target: '90%', note: 'Target core workflow success' },
  { metric: 'Alert Freshness', target: '8 seconds', note: 'Target feed-to-UI update latency' },
  { metric: 'API Response Time', target: '450 ms', note: 'Target cached REST endpoint latency' },
  { metric: 'Mobile Page Load', target: '≤ 5 seconds', note: 'Target initial mobile render' },
];
