import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Server,
  Globe,
  Monitor,
  ArrowRight,
  PhoneCall,
  Thermometer,
  Waves,
  ShieldCheck,
  Download,
  Play,
  Pause,
  Calculator,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { WorldMap } from '../components/WorldMap';
import {
  COUNTRIES_EMERGENCY,
  HAZARDS_DATA,
  HazardType,
  HISTORICAL_RECORDS,
  HISTORICAL_TREND_DATA,
} from '../data/presentationData';

/* -------------------------------------------------------------------------- */
/* SLIDE 5 — SYSTEM ARCHITECTURE: HOW HORIZON WORKS                           */
/* -------------------------------------------------------------------------- */
export const Slide5Architecture: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<1 | 2 | 3>(2);

  const layers = [
    {
      id: 1 as const,
      tag: 'LAYER 1',
      title: 'External Data Sources',
      icon: Globe,
      accent: 'border-orange-500/40 text-orange-300',
      items: [
        'USGS (Seismic Feeds)',
        'GDACS (Global Alerts)',
        'NASA EONET (Natural Events)',
        'NOAA (Ocean & Weather)',
        'Pacific Tsunami Warning Center',
        'India Meteorological Dept. (IMD)',
        'Open-Meteo (Forecast API)',
        'Historical Disaster Databases',
      ],
      why: 'Multi-agency coverage ensures global hazard visibility, but each provider uses different formats, polling intervals, and coordinate conventions.',
    },
    {
      id: 2 as const,
      tag: 'LAYER 2',
      title: 'Backend Aggregation',
      icon: Server,
      accent: 'border-cyan-400/50 text-cyan-300',
      items: [
        'Continuous Data Collection',
        'Data Normalisation',
        'GeoJSON Standardisation',
        'Duplicate Removal',
        'Internal Caching Layer',
        'Unified REST API',
        'Historical Database Store',
      ],
      why: 'Standardisation converts heterogeneous payloads into a single GeoJSON schema, while internal caching prevents upstream rate-limits and lowers response latency.',
    },
    {
      id: 3 as const,
      tag: 'LAYER 3',
      title: 'Dual-Mode Frontend',
      icon: Monitor,
      accent: 'border-emerald-400/45 text-emerald-300',
      items: [
        'Civilian Safety Interface',
        'Scientific Research Interface',
        'Interactive Geospatial Maps',
        'Real-Time Disaster Alerts',
        'Six Scientific Calculators',
        'Historical Records & CSV Export',
      ],
      why: 'A single unified frontend consumes the normalised REST API, rendering simplified public safety views or deep analytical tools on demand.',
    },
  ];

  return (
    <div className="w-full h-full flex flex-col px-10 py-6 gap-4">
      <div className="flex items-end justify-between">
        <div>
          <span className="font-tech text-xs tracking-[0.2em] text-cyan-400 uppercase">
            Act III · Engineering Pipeline
          </span>
          <h2 className="font-display text-3xl xl:text-4xl font-bold text-white mt-1">
            System Architecture: How Horizon Works
          </h2>
        </div>
        <span className="text-xs text-slate-400">Click any layer to inspect its engineering role</span>
      </div>

      {/* Three-Layer Flow */}
      <div className="flex-1 grid grid-cols-11 gap-3 items-stretch min-h-0">
        {layers.map((layer, index) => {
          const isSelected = activeLayer === layer.id;
          return (
            <React.Fragment key={layer.id}>
              <div
                onClick={() => setActiveLayer(layer.id)}
                className={`col-span-3 glass-panel rounded-2xl p-4 flex flex-col justify-between cursor-pointer transition-all ${
                  isSelected
                    ? 'ring-2 ring-cyan-400/70 bg-slate-900/90 scale-[1.01]'
                    : 'opacity-85 hover:opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`font-tech text-[11px] px-2 py-0.5 rounded border ${layer.accent}`}>
                      {layer.tag}
                    </span>
                    <layer.icon className="w-5 h-5 text-cyan-300" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-3">{layer.title}</h3>
                  <ul className="space-y-1.5">
                    {layer.items.map((item) => (
                      <li
                        key={item}
                        className="text-xs text-slate-200 bg-slate-950/65 border border-slate-800/90 rounded-lg px-2.5 py-1.5 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Animated Data Packet Connector */}
              {index < 2 && (
                <div className="col-span-1 flex flex-col items-center justify-center relative">
                  <div className="w-full h-[2px] bg-slate-800 relative overflow-hidden rounded-full">
                    <motion.div
                      className="w-6 h-full bg-gradient-to-r from-transparent via-cyan-400 to-white rounded-full"
                      animate={{ x: ['-24px', '90px'] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay: index * 0.4 }}
                    />
                  </div>
                  <ArrowRight className="w-4 h-4 text-cyan-400 mt-2" />
                  <span className="font-tech text-[9px] text-slate-400 mt-1 text-center">
                    {index === 0 ? 'RAW FEEDS' : 'GEOJSON REST'}
                  </span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Bottom Engineering Explanation */}
      <div className="glass-panel rounded-xl px-5 py-3.5 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-md bg-cyan-500/15 border border-cyan-500/30 font-tech text-xs text-cyan-300 shrink-0">
            WHY IT MATTERS · LAYER {activeLayer}
          </div>
          <p className="text-xs xl:text-sm text-slate-200">{layers[activeLayer - 1].why}</p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 6 — CIVILIAN MODE: FROM ALERT TO ACTION                              */
/* -------------------------------------------------------------------------- */
export const Slide6CivilianMode: React.FC = () => {
  const [selectedCountryCode, setSelectedCountryCode] = useState('IN');
  const [selectedHazard, setSelectedHazard] = useState<HazardType>('earthquake');

  const country = COUNTRIES_EMERGENCY.find((c) => c.code === selectedCountryCode) || COUNTRIES_EMERGENCY[0];
  const hazard = HAZARDS_DATA[selectedHazard];

  return (
    <div className="w-full h-full flex flex-col px-10 py-6 gap-4">
      <div className="flex items-end justify-between">
        <div>
          <span className="font-tech text-xs tracking-[0.2em] text-emerald-400 uppercase">
            Act III · Public Safety Interface
          </span>
          <h2 className="font-display text-3xl xl:text-4xl font-bold text-white mt-1">
            Civilian Mode: From Alert to Action
          </h2>
        </div>

        {/* Country Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Country:</span>
          {COUNTRIES_EMERGENCY.map((c) => (
            <button
              key={c.code}
              onClick={() => setSelectedCountryCode(c.code)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                c.code === selectedCountryCode
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-emerald-500/40'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-4 min-h-0">
        {/* Left: Alert Map + Environmental Indicators */}
        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          <div className="flex-1 min-h-0 relative">
            <WorldMap
              markers={[
                { id: 'c', lat: country.lat, lon: country.lon, type: 'safe', label: `${country.name} · Selected` },
                { id: 'eq', lat: 38.3, lon: 142.4, type: 'earthquake', label: 'Red · Seismic' },
                { id: 'cy', lat: 16.5, lon: 85.2, type: 'cyclone', label: 'Orange · Cyclone' },
                { id: 'fl', lat: 26.2, lon: 91.7, type: 'flood', label: 'Orange · Flood' },
              ]}
            />
            <div className="absolute top-2.5 left-2.5 flex items-center gap-2 px-2.5 py-1 rounded bg-slate-950/85 border border-slate-700 text-[10px] font-tech">
              <span className="w-2 h-2 rounded-full bg-red-500" /> RED: IMMEDIATE
              <span className="w-2 h-2 rounded-full bg-orange-400 ml-1.5" /> ORANGE: ADVISORY
              <span className="w-2 h-2 rounded-full bg-emerald-400 ml-1.5" /> GREEN: SAFE
            </div>
          </div>

          {/* Global Environmental Indicators */}
          <div className="grid grid-cols-3 gap-3">
            <div className="glass-panel rounded-xl p-3 flex items-center gap-3">
              <Thermometer className="w-5 h-5 text-orange-400 shrink-0" />
              <div>
                <span className="text-[10px] uppercase text-slate-400 block">Temperature Extremes</span>
                <span className="text-xs font-semibold text-white">Heat & Cold Anomaly Feed</span>
              </div>
            </div>
            <div className="glass-panel rounded-xl p-3 flex items-center gap-3">
              <Waves className="w-5 h-5 text-cyan-400 shrink-0" />
              <div>
                <span className="text-[10px] uppercase text-slate-400 block">Global Sea-Level</span>
                <span className="text-xs font-semibold text-white">Coastal Rise Indicator</span>
              </div>
            </div>
            <div className="glass-panel rounded-xl p-3 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <span className="text-[10px] uppercase text-slate-400 block">Ozone Indicator</span>
                <span className="text-xs font-semibold text-white">Atmospheric UV Status</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Emergency Contacts + Safety Precautions */}
        <div className="col-span-5 flex flex-col gap-3 min-h-0">
          {/* Emergency Contact Card */}
          <div className="glass-panel-emerald rounded-xl p-4">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <h3 className="font-display text-sm font-bold text-white">
                  Emergency Contacts — {country.name}
                </h3>
              </div>
              <span className="text-[11px] font-tech text-emerald-300">{country.agency}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-950/60 rounded-lg px-2.5 py-1.5 flex justify-between">
                <span className="text-slate-400">General</span>
                <span className="font-bold text-emerald-300">{country.general}</span>
              </div>
              <div className="bg-slate-950/60 rounded-lg px-2.5 py-1.5 flex justify-between">
                <span className="text-slate-400">Police</span>
                <span className="font-semibold text-white">{country.police}</span>
              </div>
              <div className="bg-slate-950/60 rounded-lg px-2.5 py-1.5 flex justify-between">
                <span className="text-slate-400">Ambulance</span>
                <span className="font-semibold text-white">{country.ambulance}</span>
              </div>
              <div className="bg-slate-950/60 rounded-lg px-2.5 py-1.5 flex justify-between">
                <span className="text-slate-400">Fire</span>
                <span className="font-semibold text-white">{country.fire}</span>
              </div>
              <div className="col-span-2 bg-slate-950/60 rounded-lg px-2.5 py-1.5 flex justify-between">
                <span className="text-slate-400">Disaster Helpline</span>
                <span className="font-bold text-cyan-300">{country.disasterHelpline}</span>
              </div>
            </div>
          </div>

          {/* Safety Precautions */}
          <div className="glass-panel rounded-xl p-4 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display text-sm font-bold text-white">Safety Guidance</h3>
                <div className="flex gap-1">
                  {(Object.keys(HAZARDS_DATA) as HazardType[]).map((h) => (
                    <button
                      key={h}
                      onClick={() => setSelectedHazard(h)}
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold capitalize cursor-pointer border ${
                        selectedHazard === h
                          ? 'bg-cyan-500/25 border-cyan-400 text-white'
                          : 'bg-slate-900 border-slate-700 text-slate-400'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-red-500/15 border border-red-500/35 px-3 py-2 mb-2.5">
                <span className="text-[10px] font-tech text-red-300 uppercase block">Core Action</span>
                <span className="text-xs font-semibold text-white">{hazard.safety.coreRule}</span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="bg-slate-900/70 rounded-lg px-3 py-1.5">
                  <span className="text-cyan-300 font-semibold">Before: </span>
                  <span className="text-slate-300">{hazard.safety.before}</span>
                </div>
                <div className="bg-slate-900/70 rounded-lg px-3 py-1.5">
                  <span className="text-orange-300 font-semibold">During: </span>
                  <span className="text-slate-300">{hazard.safety.during}</span>
                </div>
                <div className="bg-slate-900/70 rounded-lg px-3 py-1.5">
                  <span className="text-emerald-300 font-semibold">After: </span>
                  <span className="text-slate-300">{hazard.safety.after}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 7 — SCIENTIFIC MODE: TURNING DISASTERS INTO DATA                     */
/* -------------------------------------------------------------------------- */
export const Slide7ScientificMode: React.FC = () => {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [maxYear, setMaxYear] = useState<number>(2022);
  const [minMag, setMinMag] = useState<number>(6.0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setMaxYear((prev) => (prev >= 2022 ? 2004 : prev + 2));
    }, 850);
    return () => clearInterval(id);
  }, [isPlaying]);

  const filtered = useMemo(() => {
    return HISTORICAL_RECORDS.filter((r) => {
      if (typeFilter !== 'all' && r.type !== typeFilter) return false;
      if (countryFilter !== 'all' && r.country !== countryFilter) return false;
      if (r.year > maxYear) return false;
      if (r.magnitudeNum < minMag) return false;
      return true;
    });
  }, [typeFilter, countryFilter, maxYear, minMag]);

  const countries = useMemo(
    () => ['all', ...Array.from(new Set(HISTORICAL_RECORDS.map((r) => r.country)))],
    []
  );

  const exportCsv = () => {
    const header = 'ID,Year,Type,Country,Region,Severity,Affected,Source\n';
    const rows = filtered
      .map((r) => `${r.id},${r.year},${r.type},${r.country},"${r.region}","${r.severity}","${r.affected}",${r.source}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `horizon_historical_records_${maxYear}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full h-full flex flex-col px-10 py-6 gap-3.5">
      <div className="flex items-end justify-between">
        <div>
          <span className="font-tech text-xs tracking-[0.2em] text-cyan-400 uppercase">
            Act III · Scientific Exploration
          </span>
          <h2 className="font-display text-3xl xl:text-4xl font-bold text-white mt-1">
            Scientific Mode: Turning Disasters into Data
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-slate-300 bg-slate-900/80 border border-slate-700 px-3 py-1.5 rounded-lg">
            Curated Sources: <strong className="text-cyan-300">EM-DAT · GDIS · NOAA · Kaggle</strong>
          </span>
          <button
            onClick={exportCsv}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-200 text-xs font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV ({filtered.length})
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="glass-panel rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Type:</span>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-slate-900 border border-slate-700 rounded-md px-2.5 py-1 text-white"
          >
            <option value="all">All Hazards</option>
            <option value="earthquake">Earthquake</option>
            <option value="flood">Flood</option>
            <option value="cyclone">Cyclone</option>
            <option value="volcano">Volcano</option>
            <option value="tsunami">Tsunami</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-400">Country:</span>
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="bg-slate-900 border border-slate-700 rounded-md px-2.5 py-1 text-white"
          >
            {countries.map((c) => (
              <option key={c} value={c}>
                {c === 'all' ? 'All Countries' : c}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-md bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 cursor-pointer"
            title="Play/Pause Historical Timeline"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <span className="text-slate-400">Year ≤ {maxYear}:</span>
          <input
            type="range"
            min={2004}
            max={2022}
            value={maxYear}
            onChange={(e) => setMaxYear(Number(e.target.value))}
            className="w-28 accent-cyan-400"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-400">Min Severity Index ({minMag.toFixed(1)}):</span>
          <input
            type="range"
            min={6.0}
            max={9.0}
            step={0.5}
            value={minMag}
            onChange={(e) => setMinMag(Number(e.target.value))}
            className="w-24 accent-orange-400"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-12 gap-4 min-h-0">
        {/* Map + Trend Chart */}
        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          <div className="flex-1 min-h-0">
            <WorldMap
              markers={filtered.map((r) => ({
                id: r.id,
                lat: r.lat,
                lon: r.lon,
                type: r.type,
                label: `${r.year} · ${r.country}`,
              }))}
            />
          </div>
          <div className="h-36 glass-panel rounded-xl p-2.5">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={HISTORICAL_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="period" stroke="#94a3b8" fontSize={10} />
                <YAxis stroke="#94a3b8" fontSize={10} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid rgba(34,211,238,0.3)',
                    fontSize: '11px',
                  }}
                />
                <Area type="monotone" dataKey="floods" stackId="1" stroke="#38bdf8" fill="#0284c7" fillOpacity={0.35} />
                <Area type="monotone" dataKey="cyclones" stackId="1" stroke="#f97316" fill="#ea580c" fillOpacity={0.35} />
                <Area type="monotone" dataKey="earthquakes" stackId="1" stroke="#ef4444" fill="#dc2626" fillOpacity={0.35} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tabular Records */}
        <div className="col-span-5 glass-panel rounded-xl p-3 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-display text-sm font-bold text-white">Historical Event Records</h3>
            <span className="text-[11px] font-tech text-cyan-300">{filtered.length} MATCHING</span>
          </div>
          <div className="flex-1 overflow-y-auto pr-1">
            <table className="w-full text-left text-xs">
              <thead className="text-[10px] uppercase text-slate-400 border-b border-slate-800 sticky top-0 bg-[#071022]">
                <tr>
                  <th className="py-1.5">Year</th>
                  <th className="py-1.5">Type</th>
                  <th className="py-1.5">Country</th>
                  <th className="py-1.5">Severity</th>
                  <th className="py-1.5">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filtered.map((rec) => (
                  <tr key={rec.id} className="hover:bg-cyan-500/5">
                    <td className="py-2 font-tech text-cyan-300">{rec.year}</td>
                    <td className="py-2 capitalize text-slate-200">{rec.type}</td>
                    <td className="py-2 text-white font-medium">{rec.country}</td>
                    <td className="py-2 text-orange-300">{rec.severity}</td>
                    <td className="py-2 text-slate-400">{rec.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 8 — THE SIX SCIENTIFIC CALCULATORS                                   */
/* -------------------------------------------------------------------------- */
type CalcId = 'energy' | 'distance' | 'tsunami' | 'flood' | 'runoff' | 'cyclone';

export const Slide8Calculators: React.FC = () => {
  const [active, setActive] = useState<CalcId>('energy');

  // 1. Earthquake Energy
  const [eqMag, setEqMag] = useState(6.0);
  const eqEnergy = Math.pow(10, 1.5 * eqMag + 4.8);

  // 2. Epicentre Distance
  const [deltaT, setDeltaT] = useState(10.0);
  const [vp, setVp] = useState(6.0);
  const [vs, setVs] = useState(3.5);
  const epicentreDist = vp > vs ? (deltaT * vp * vs) / (vp - vs) : 0;

  // 3. Tsunami Arrival
  const [depthM, setDepthM] = useState(4000);
  const [distKm, setDistKm] = useState(1000);
  const waveSpeedMs = Math.sqrt(9.81 * Math.max(1, depthM));
  const tsunamiMin = (distKm * 1000) / waveSpeedMs / 60;

  // 4. Flood Discharge (Manning's)
  const [nRough, setNRough] = useState(0.035);
  const [areaM2, setAreaM2] = useState(28);
  const [hydRadius, setHydRadius] = useState(1.8);
  const [slope, setSlope] = useState(0.0025);
  const floodQ =
    nRough > 0 ? (1 / nRough) * areaM2 * Math.pow(hydRadius, 2 / 3) * Math.pow(slope, 0.5) : 0;

  // 5. Peak Runoff (Rational Method)
  const [runoffC, setRunoffC] = useState(0.6);
  const [rainI, setRainI] = useState(50);
  const [catchmentA, setCatchmentA] = useState(10);
  const peakQ = 0.278 * runoffC * rainI * catchmentA;

  // 6. Cyclone Classification (IMD)
  const [windKt, setWindKt] = useState(100);
  const getImdClass = (kt: number) => {
    if (kt < 17) return 'Low Pressure Area';
    if (kt <= 27) return 'Depression';
    if (kt <= 33) return 'Deep Depression';
    if (kt <= 47) return 'Cyclonic Storm';
    if (kt <= 63) return 'Severe Cyclonic Storm';
    if (kt <= 89) return 'Very Severe Cyclonic Storm';
    if (kt <= 119) return 'Extremely Severe Cyclonic Storm';
    return 'Super Cyclonic Storm';
  };

  const tabs: { id: CalcId; title: string; formula: string }[] = [
    { id: 'energy', title: '1. Earthquake Energy', formula: 'log10 E = 1.5M + 4.8' },
    { id: 'distance', title: '2. Epicentre Distance', formula: 'd = Δt·Vp·Vs / (Vp − Vs)' },
    { id: 'tsunami', title: '3. Tsunami Arrival', formula: 'c = √(gh),  t = L / c' },
    { id: 'flood', title: '4. Flood Discharge', formula: 'Q = (1/n)·A·R^(2/3)·S^(1/2)' },
    { id: 'runoff', title: '5. Peak Runoff', formula: 'Q = 0.278 · C · i · A' },
    { id: 'cyclone', title: '6. Cyclone Classification', formula: 'IMD Sustained Wind (kt)' },
  ];

  return (
    <div className="w-full h-full flex flex-col px-10 py-6 gap-4">
      <div className="flex items-end justify-between">
        <div>
          <span className="font-tech text-xs tracking-[0.2em] text-cyan-400 uppercase">
            Act IV · Interactive Scientific Modelling
          </span>
          <h2 className="font-display text-3xl xl:text-4xl font-bold text-white mt-1">
            The Six Scientific Calculators
          </h2>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/30 text-[11px] text-amber-200">
          <Info className="w-3.5 h-3.5 shrink-0" />
          Educational &amp; illustrative models — not substitutes for operational engineering tools.
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-5 min-h-0">
        {/* Left: 6 Selector Buttons */}
        <div className="col-span-4 flex flex-col gap-2.5 justify-between">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`text-left px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                active === t.id
                  ? 'bg-cyan-500/20 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                  : 'bg-slate-900/70 border-slate-800 hover:border-cyan-500/40'
              }`}
            >
              <div className="font-display text-sm font-bold text-white">{t.title}</div>
              <div className="font-tech text-[11px] text-cyan-300 mt-0.5">{t.formula}</div>
            </button>
          ))}
        </div>

        {/* Right: Interactive Calculator Panel */}
        <div className="col-span-8 glass-panel rounded-2xl p-6 flex flex-col justify-between">
          {active === 'energy' && (
            <div className="space-y-5">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Earthquake Energy Release</h3>
                  <p className="font-tech text-sm text-cyan-300 mt-1">log₁₀ E = 1.5M + 4.8</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEqMag(6.0)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-200 cursor-pointer"
                  >
                    Paper Example: M 6.0
                  </button>
                  <button
                    onClick={() => setEqMag(7.0)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-orange-200 cursor-pointer"
                  >
                    Paper Example: M 7.0
                  </button>
                </div>
              </div>

              <div className="bg-slate-950/65 rounded-xl p-4 border border-slate-800">
                <label className="text-xs text-slate-400 block mb-2">Moment / Richter Magnitude (M)</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min={1}
                    max={9.5}
                    step={0.1}
                    value={eqMag}
                    onChange={(e) => setEqMag(Number(e.target.value))}
                    className="flex-1 accent-cyan-400"
                  />
                  <input
                    type="number"
                    step="0.1"
                    value={eqMag}
                    onChange={(e) => setEqMag(Number(e.target.value))}
                    className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm font-bold text-white"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/35 p-5 flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase text-cyan-300 block">Calculated Seismic Energy (E)</span>
                  <span className="font-display text-3xl font-bold text-white">
                    {eqEnergy.toExponential(2).replace('e+', ' × 10^')} J
                  </span>
                </div>
                <Calculator className="w-8 h-8 text-cyan-400" />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>Paper Benchmarks:</strong> Magnitude 6.0 yields <strong>6.31 × 10¹³ J</strong>, while
                Magnitude 7.0 yields <strong>2.00 × 10¹⁵ J</strong> — demonstrating that each unit increase releases ~31.6× more energy.
              </p>
            </div>
          )}

          {active === 'distance' && (
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Epicentre Distance</h3>
                  <p className="font-tech text-sm text-cyan-300 mt-1">d = Δt × Vp × Vs / (Vp − Vs)</p>
                </div>
                <button
                  onClick={() => {
                    setDeltaT(10.0);
                    setVp(6.0);
                    setVs(3.5);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-200 cursor-pointer"
                >
                  Load Paper Example (84 km)
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-950/65 rounded-xl p-3 border border-slate-800">
                  <label className="text-[11px] text-slate-400 block mb-1">S–P Arrival Δt (s)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={deltaT}
                    onChange={(e) => setDeltaT(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-white"
                  />
                </div>
                <div className="bg-slate-950/65 rounded-xl p-3 border border-slate-800">
                  <label className="text-[11px] text-slate-400 block mb-1">P-Wave Velocity Vp (km/s)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={vp}
                    onChange={(e) => setVp(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-white"
                  />
                </div>
                <div className="bg-slate-950/65 rounded-xl p-3 border border-slate-800">
                  <label className="text-[11px] text-slate-400 block mb-1">S-Wave Velocity Vs (km/s)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={vs}
                    onChange={(e) => setVs(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/35 p-5 flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase text-cyan-300 block">Estimated Epicentre Distance (d)</span>
                  <span className="font-display text-3xl font-bold text-white">
                    {epicentreDist.toFixed(1)} km
                  </span>
                </div>
                <Calculator className="w-8 h-8 text-cyan-400" />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Uses the arrival-time difference (Δt) between faster primary P-waves and slower secondary S-waves to
                estimate radial distance from a seismic station.
              </p>
            </div>
          )}

          {active === 'tsunami' && (
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Tsunami Wave Speed &amp; Arrival</h3>
                  <p className="font-tech text-sm text-cyan-300 mt-1">c = √(gh),   t = L / c</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setDepthM(4000);
                      setDistKm(1000);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-200 cursor-pointer"
                  >
                    Deep (4,000 m)
                  </button>
                  <button
                    onClick={() => {
                      setDepthM(200);
                      setDistKm(1000);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-orange-200 cursor-pointer"
                  >
                    Shelf (200 m)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950/65 rounded-xl p-3.5 border border-slate-800">
                  <label className="text-xs text-slate-400 block mb-1">Ocean Depth h (m)</label>
                  <input
                    type="number"
                    value={depthM}
                    onChange={(e) => setDepthM(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white"
                  />
                </div>
                <div className="bg-slate-950/65 rounded-xl p-3.5 border border-slate-800">
                  <label className="text-xs text-slate-400 block mb-1">Propagation Distance L (km)</label>
                  <input
                    type="number"
                    value={distKm}
                    onChange={(e) => setDistKm(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/35 p-4">
                  <span className="text-xs uppercase text-cyan-300 block">Wave Speed (c)</span>
                  <span className="font-display text-2xl font-bold text-white">
                    {waveSpeedMs.toFixed(1)} m/s ({(waveSpeedMs * 3.6).toFixed(0)} km/h)
                  </span>
                </div>
                <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/35 p-4">
                  <span className="text-xs uppercase text-cyan-300 block">Estimated Arrival (t)</span>
                  <span className="font-display text-2xl font-bold text-white">
                    {tsunamiMin.toFixed(1)} min
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>Paper Benchmarks:</strong> Over 1,000 km, a tsunami travels in{' '}
                <strong>~84.1 minutes</strong> at 4,000 m depth versus <strong>~376 minutes</strong> at 200 m shelf depth.
              </p>
            </div>
          )}

          {active === 'flood' && (
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Flood Discharge (Manning&apos;s Equation)</h3>
                  <p className="font-tech text-sm text-cyan-300 mt-1">Q = (1/n) × A × R^(2/3) × S^(1/2)</p>
                </div>
                <button
                  onClick={() => {
                    setNRough(0.035);
                    setAreaM2(28);
                    setHydRadius(1.8);
                    setSlope(0.0025);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-200 cursor-pointer"
                >
                  Load Paper Example (~59.3 m³/s)
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                <div className="bg-slate-950/65 rounded-xl p-3 border border-slate-800">
                  <label className="text-[11px] text-slate-400 block mb-1">Roughness n</label>
                  <input
                    type="number"
                    step="0.005"
                    value={nRough}
                    onChange={(e) => setNRough(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-sm text-white"
                  />
                </div>
                <div className="bg-slate-950/65 rounded-xl p-3 border border-slate-800">
                  <label className="text-[11px] text-slate-400 block mb-1">Area A (m²)</label>
                  <input
                    type="number"
                    value={areaM2}
                    onChange={(e) => setAreaM2(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-sm text-white"
                  />
                </div>
                <div className="bg-slate-950/65 rounded-xl p-3 border border-slate-800">
                  <label className="text-[11px] text-slate-400 block mb-1">Radius R (m)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={hydRadius}
                    onChange={(e) => setHydRadius(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-sm text-white"
                  />
                </div>
                <div className="bg-slate-950/65 rounded-xl p-3 border border-slate-800">
                  <label className="text-[11px] text-slate-400 block mb-1">Slope S</label>
                  <input
                    type="number"
                    step="0.0005"
                    value={slope}
                    onChange={(e) => setSlope(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-sm text-white"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/35 p-5 flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase text-cyan-300 block">Channel Discharge (Q)</span>
                  <span className="font-display text-3xl font-bold text-white">{floodQ.toFixed(1)} m³/s</span>
                </div>
                <Calculator className="w-8 h-8 text-cyan-400" />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Estimates open-channel volumetric flow rate from channel roughness (n), cross-sectional area (A),
                hydraulic radius (R), and bed slope (S).
              </p>
            </div>
          )}

          {active === 'runoff' && (
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Peak Runoff (Rational Method)</h3>
                  <p className="font-tech text-sm text-cyan-300 mt-1">Q = 0.278 × C × i × A</p>
                </div>
                <button
                  onClick={() => {
                    setRunoffC(0.6);
                    setRainI(50);
                    setCatchmentA(10);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-200 cursor-pointer"
                >
                  Load Paper Example (83.4 m³/s)
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-950/65 rounded-xl p-3 border border-slate-800">
                  <label className="text-[11px] text-slate-400 block mb-1">Runoff Coeff. C</label>
                  <input
                    type="number"
                    step="0.05"
                    value={runoffC}
                    onChange={(e) => setRunoffC(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-white"
                  />
                </div>
                <div className="bg-slate-950/65 rounded-xl p-3 border border-slate-800">
                  <label className="text-[11px] text-slate-400 block mb-1">Rainfall Intensity i (mm/h)</label>
                  <input
                    type="number"
                    value={rainI}
                    onChange={(e) => setRainI(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-white"
                  />
                </div>
                <div className="bg-slate-950/65 rounded-xl p-3 border border-slate-800">
                  <label className="text-[11px] text-slate-400 block mb-1">Catchment Area A (km²)</label>
                  <input
                    type="number"
                    value={catchmentA}
                    onChange={(e) => setCatchmentA(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/35 p-5 flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase text-cyan-300 block">Peak Surface Runoff (Q)</span>
                  <span className="font-display text-3xl font-bold text-white">{peakQ.toFixed(1)} m³/s</span>
                </div>
                <Calculator className="w-8 h-8 text-cyan-400" />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Computes peak drainage discharge for small-to-medium catchments using surface permeability (C), storm
                rainfall intensity (i), and drainage area (A).
              </p>
            </div>
          )}

          {active === 'cyclone' && (
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Cyclone Classification (IMD Scale)</h3>
                  <p className="font-tech text-sm text-cyan-300 mt-1">Based on Maximum Sustained Wind Speed (kt)</p>
                </div>
                <button
                  onClick={() => setWindKt(100)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-orange-200 cursor-pointer"
                >
                  Load Paper Example (100 kt)
                </button>
              </div>

              <div className="bg-slate-950/65 rounded-xl p-4 border border-slate-800">
                <label className="text-xs text-slate-400 block mb-2">Sustained Wind Speed (knots)</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min={15}
                    max={150}
                    value={windKt}
                    onChange={(e) => setWindKt(Number(e.target.value))}
                    className="flex-1 accent-orange-400"
                  />
                  <input
                    type="number"
                    value={windKt}
                    onChange={(e) => setWindKt(Number(e.target.value))}
                    className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm font-bold text-white"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-orange-500/15 border border-orange-400/40 p-5 flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase text-orange-300 block">IMD Classification ({windKt} kt)</span>
                  <span className="font-display text-2xl font-bold text-white">{getImdClass(windKt)}</span>
                </div>
                <Calculator className="w-8 h-8 text-orange-400" />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>Paper Benchmark:</strong> A sustained wind speed of <strong>100 kt</strong> corresponds to an{' '}
                <strong>Extremely Severe Cyclonic Storm</strong> under India Meteorological Department thresholds.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
