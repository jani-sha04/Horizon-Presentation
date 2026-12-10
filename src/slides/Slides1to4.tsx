import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  AlertTriangle,
  Database,
  ShieldAlert,
  Microscope,
  Layers,
  Activity,
  PhoneCall,
  Thermometer,
  Calculator,
  FileSpreadsheet,
  Waves,
  Flame,
  Wind,
  CloudRain,
  Radio,
} from 'lucide-react';
import { Globe3D } from '../components/Globe3D';
import { WorldMap } from '../components/WorldMap';
import { HazardSceneVisual } from '../components/HazardSceneVisual';
import { HazardType, HAZARDS_DATA, TEAM_INFO } from '../data/presentationData';

/* -------------------------------------------------------------------------- */
/* SLIDE 1 — CINEMATIC OPENING: THE WORLD NEEDS A WARNING                     */
/* -------------------------------------------------------------------------- */
export const Slide1Opening: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  const [quakeActive, setQuakeActive] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setQuakeActive(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-between px-10 py-8 overflow-hidden">
      {/* Background Radar Sweep Ring */}
      <div className="pointer-events-none absolute right-[-6%] top-1/2 -translate-y-1/2 w-[660px] h-[660px] rounded-full border border-cyan-500/15">
        <div
          className="w-full h-full rounded-full animate-radar"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(6, 182, 212, 0.18) 0deg, rgba(6, 182, 212, 0) 55deg, transparent 360deg)',
          }}
        />
      </div>

      {/* Left Content — Stable & Readable */}
      <div className="relative z-10 max-w-[56%] flex flex-col justify-center space-y-5">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 self-start px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30"
        >
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-[11px] tracking-[0.2em] text-cyan-300 uppercase">
            Global Disaster Intelligence Platform
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
        >
          <h1 className="font-display text-6xl xl:text-7xl font-bold tracking-tight text-white leading-none">
            HORIZON
          </h1>
          <p className="mt-3 text-xl xl:text-2xl font-medium text-cyan-100 leading-snug">
            A Dual-Mode Web Platform for Real-Time Disaster Alerts and Scientific Disaster Analysis
          </p>
          <p className="mt-2 text-base text-cyan-400/90 italic font-medium">
            &ldquo;Turning Global Disaster Data into Actionable Intelligence.&rdquo;
          </p>
        </motion.div>

        {/* Team & Faculty Metadata */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="glass-panel rounded-xl p-4 space-y-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-500/15 pb-2">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 block">Presented To</span>
              <span className="text-sm font-semibold text-emerald-300">{TEAM_INFO.presentedTo}</span>
            </div>
            <div className="text-right">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 block">
                {TEAM_INFO.department}
              </span>
              <span className="text-xs text-slate-200">{TEAM_INFO.institution}</span>
            </div>
          </div>

          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1.5">
              Presented By
            </span>
            <div className="grid grid-cols-3 gap-x-4 gap-y-1 text-xs font-medium text-slate-100">
              {TEAM_INFO.teamMembers.map((member) => (
                <div key={member} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>{member}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="pt-1"
        >
          <button
            onClick={onStart}
            className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-600 hover:from-cyan-400 hover:to-sky-500 text-slate-950 font-display font-bold text-base tracking-wide shadow-[0_0_28px_rgba(6,182,212,0.45)] transition-all cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-950 transition-transform group-hover:translate-x-0.5" />
            START PRESENTATION
          </button>
        </motion.div>
      </div>

      {/* Right 3D Globe */}
      <div
        className={`relative w-[44%] h-[88%] flex items-center justify-center ${
          quakeActive ? 'animate-quake-subtle' : ''
        }`}
      >
        <Globe3D mode="crisis" rotationSpeed={0.0025} />
        <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-950/80 border border-red-500/30 text-[11px] font-tech text-red-300 flex items-center gap-2">
          <Radio className="w-3.5 h-3.5 text-red-400 animate-pulse" />
          GLOBAL TELEMETRY SIMULATION
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 2 — THE PROBLEM: DISASTER INFORMATION IS FRAGMENTED                  */
/* -------------------------------------------------------------------------- */
export const Slide2Problem: React.FC = () => {
  const [unified, setUnified] = useState(false);

  const scatteredMarkers = [
    { id: 'eq', lat: 38.3, lon: 142.4, type: 'earthquake' as const, label: 'USGS · Seismic' },
    { id: 'fl', lat: 26.2, lon: 91.7, type: 'flood' as const, label: 'Hydro · Flood' },
    { id: 'cy', lat: 16.5, lon: 85.2, type: 'cyclone' as const, label: 'IMD/NOAA · Cyclone' },
    { id: 'vo', lat: -8.1, lon: 112.9, type: 'volcano' as const, label: 'EONET · Volcano' },
    { id: 'ts', lat: 2.5, lon: 95.8, type: 'tsunami' as const, label: 'PTWC · Tsunami' },
  ];

  const unifiedConnections = unified
    ? [
        { from: [142.4, 38.3] as [number, number], to: [78.9, 21.1] as [number, number], color: '#22d3ee' },
        { from: [91.7, 26.2] as [number, number], to: [78.9, 21.1] as [number, number], color: '#22d3ee' },
        { from: [85.2, 16.5] as [number, number], to: [78.9, 21.1] as [number, number], color: '#22d3ee' },
        { from: [112.9, -8.1] as [number, number], to: [78.9, 21.1] as [number, number], color: '#22d3ee' },
        { from: [95.8, 2.5] as [number, number], to: [78.9, 21.1] as [number, number], color: '#22d3ee' },
      ]
    : [];

  return (
    <div className="w-full h-full flex flex-col px-10 py-6 gap-5">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <span className="font-tech text-xs tracking-[0.2em] text-orange-400 uppercase">
            Act I · The Global Challenge
          </span>
          <h2 className="font-display text-3xl xl:text-4xl font-bold text-white mt-1">
            Disaster Information Is Fragmented
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            &ldquo;Disaster information exists, but it is scattered across multiple systems, formats, and platforms.&rdquo;
          </p>
        </div>

        <button
          onClick={() => setUnified(!unified)}
          className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
            unified
              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.25)]'
              : 'bg-red-500/15 border-red-500/40 text-red-200 hover:bg-red-500/25'
          }`}
        >
          {unified ? 'Unified Global Map Active (Click to Reset)' : 'Simulate Unification →'}
        </button>
      </div>

      {/* Main Grid */}
      <div className="flex-1 grid grid-cols-12 gap-5 min-h-0">
        {/* Map */}
        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          <div className="flex-1 min-h-0">
            <WorldMap
              markers={
                unified
                  ? [
                      ...scatteredMarkers,
                      { id: 'hub', lat: 21.1, lon: 78.9, type: 'safe', label: 'HORIZON UNIFIED HUB' },
                    ]
                  : scatteredMarkers
              }
              connections={unifiedConnections}
              showRadar={unified}
            />
          </div>

          {/* 2000-2019 Research Facts */}
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-panel-danger rounded-xl px-4 py-3 flex items-center justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-red-300/80 block">
                  Major Events (2000–2019)
                </span>
                <span className="font-display text-2xl font-bold text-white">~7,300</span>
              </div>
              <AlertTriangle className="w-7 h-7 text-red-400/80" />
            </div>
            <div className="glass-panel-danger rounded-xl px-4 py-3 flex items-center justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-orange-300/80 block">
                  Global Fatalities (2000–2019)
                </span>
                <span className="font-display text-2xl font-bold text-white">~1.23 Million</span>
              </div>
              <Activity className="w-7 h-7 text-orange-400/80" />
            </div>
          </div>
        </div>

        {/* Three Core Problems */}
        <div className="col-span-5 flex flex-col justify-between gap-3">
          {[
            {
              num: '01',
              title: 'Fragmented Real-Time Information',
              desc: 'Seismic, hydrological, cyclonic, volcanic, and tsunami feeds reside on disconnected agency portals with incompatible schemas.',
              icon: Layers,
              color: 'text-red-400',
            },
            {
              num: '02',
              title: 'Limited Accessibility of Historical Data',
              desc: 'Curated scientific archives (EM-DAT, GDIS, NOAA) are difficult for students, researchers, and planners to explore alongside live events.',
              icon: Database,
              color: 'text-orange-400',
            },
            {
              num: '03',
              title: 'Public Safety vs. Scientific Analysis Gap',
              desc: 'Citizens need clear alerts, emergency contacts, and safety steps — whereas researchers need filters, statistics, and physical models.',
              icon: ShieldAlert,
              color: 'text-cyan-400',
            },
          ].map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.12 }}
              className="glass-panel rounded-xl p-4 flex gap-3.5 items-start flex-1"
            >
              <div className="w-9 h-9 rounded-lg bg-slate-900/90 border border-cyan-500/25 flex items-center justify-center shrink-0">
                <item.icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-tech text-[11px] text-cyan-400">{item.num}</span>
                  <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 3 — INTRODUCING HORIZON: ONE PLATFORM, TWO PERSPECTIVES              */
/* -------------------------------------------------------------------------- */
export const Slide3DualMode: React.FC = () => {
  const [mode, setMode] = useState<'civilian' | 'scientific'>('civilian');

  return (
    <div className="w-full h-full flex flex-col px-10 py-6 gap-4">
      <div className="flex items-end justify-between">
        <div>
          <span className="font-tech text-xs tracking-[0.2em] text-cyan-400 uppercase">
            Act II · The Core Innovation
          </span>
          <h2 className="font-display text-3xl xl:text-4xl font-bold text-white mt-1">
            Introducing Horizon: One Platform, Two Perspectives
          </h2>
        </div>
        <p className="text-xs xl:text-sm font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-3.5 py-1.5 rounded-full">
          &ldquo;One platform. Two perspectives. One connected source of disaster intelligence.&rdquo;
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => setMode('civilian')}
          className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-display font-semibold text-sm transition-all cursor-pointer border ${
            mode === 'civilian'
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 shadow-[0_0_24px_rgba(16,185,129,0.3)]'
              : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          CIVILIAN MODE (Public Safety)
        </button>

        <button
          onClick={() => setMode('scientific')}
          className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-display font-semibold text-sm transition-all cursor-pointer border ${
            mode === 'scientific'
              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_24px_rgba(6,182,212,0.3)]'
              : 'bg-slate-900/70 border-slate-700 text-slate-400 hover:text-white'
          }`}
        >
          <Microscope className="w-4 h-4" />
          SCIENTIFIC MODE (Research & Analysis)
        </button>
      </div>

      {/* Interactive Dual-Mode Showcase */}
      <div className="flex-1 grid grid-cols-12 gap-5 min-h-0">
        {/* Left: 3D Globe */}
        <div className="col-span-5 glass-panel rounded-2xl p-4 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="w-full h-full min-h-[260px]">
            <Globe3D mode={mode === 'civilian' ? 'resilience' : 'unified'} showArcs rotationSpeed={0.003} />
          </div>
          <div className="absolute bottom-3 px-3 py-1 rounded-full bg-slate-950/85 border border-cyan-500/30 text-[11px] font-tech text-cyan-300">
            {mode === 'civilian' ? 'PUBLIC ALERT & SAFETY LAYER' : 'RESEARCH & ANALYTICAL LAYER'}
          </div>
        </div>

        {/* Right: Dynamic Dashboard Preview */}
        <div className="col-span-7 glass-panel rounded-2xl p-5 flex flex-col justify-between">
          {mode === 'civilian' ? (
            <motion.div
              key="civ"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                <div>
                  <span className="font-tech text-[11px] text-emerald-400">CIVILIAN INTERFACE</span>
                  <h3 className="font-display text-xl font-bold text-white">
                    Simplified Public-Facing Dashboard
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
                  Actionable & Clear
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5 flex-1">
                {[
                  {
                    icon: AlertTriangle,
                    title: 'Real-Time Disaster Alerts',
                    desc: 'Live hazard map & active warning list aggregated from official agencies.',
                    color: 'text-red-400',
                  },
                  {
                    icon: PhoneCall,
                    title: 'Emergency Contact Details',
                    desc: 'Country-specific police, ambulance, fire, and national disaster helplines.',
                    color: 'text-emerald-400',
                  },
                  {
                    icon: ShieldAlert,
                    title: 'Safety & Mitigation Guidance',
                    desc: 'Clear Before, During, and After instructions tailored per disaster type.',
                    color: 'text-orange-400',
                  },
                  {
                    icon: Thermometer,
                    title: 'Global Environmental Indicators',
                    desc: 'At-a-glance tracking of temperature extremes, sea-level, and ozone.',
                    color: 'text-cyan-400',
                  },
                ].map((card) => (
                  <div key={card.title} className="rounded-xl bg-slate-900/75 border border-emerald-500/20 p-3.5">
                    <card.icon className={`w-5 h-5 ${card.color} mb-2`} />
                    <h4 className="font-display text-sm font-semibold text-white">{card.title}</h4>
                    <p className="text-xs text-slate-300 mt-1">{card.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="sci"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
                <div>
                  <span className="font-tech text-[11px] text-cyan-400">SCIENTIFIC INTERFACE</span>
                  <h3 className="font-display text-xl font-bold text-white">
                    Data-Rich Research & Modelling Dashboard
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-cyan-500/20 text-cyan-300 text-xs font-semibold">
                  Analytical & Exportable
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5 flex-1">
                {[
                  {
                    icon: Database,
                    title: 'Historical Disaster Records',
                    desc: 'Curated multi-decade archives from EM-DAT, GDIS, NOAA, and Kaggle.',
                    color: 'text-cyan-400',
                  },
                  {
                    icon: Layers,
                    title: 'Geographical Exploration',
                    desc: 'Filterable spatial event distributions by country, year range, and severity.',
                    color: 'text-sky-400',
                  },
                  {
                    icon: FileSpreadsheet,
                    title: 'Statistical Analysis & CSV Export',
                    desc: 'Trend charts, tabular inspection, and direct CSV dataset downloads.',
                    color: 'text-emerald-400',
                  },
                  {
                    icon: Calculator,
                    title: 'Six Scientific Calculators',
                    desc: 'Interactive seismic, tsunami, hydrological, runoff, and cyclone models.',
                    color: 'text-orange-400',
                  },
                ].map((card) => (
                  <div key={card.title} className="rounded-xl bg-slate-900/75 border border-cyan-500/20 p-3.5">
                    <card.icon className={`w-5 h-5 ${card.color} mb-2`} />
                    <h4 className="font-display text-sm font-semibold text-white">{card.title}</h4>
                    <p className="text-xs text-slate-300 mt-1">{card.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 4 — GLOBAL DISASTER MONITORING: FIVE HAZARDS                         */
/* -------------------------------------------------------------------------- */
export const Slide4FiveHazards: React.FC = () => {
  const [selected, setSelected] = useState<HazardType>('earthquake');
  const active = HAZARDS_DATA[selected];

  const icons: Record<HazardType, React.ElementType> = {
    earthquake: Activity,
    flood: CloudRain,
    cyclone: Wind,
    volcano: Flame,
    tsunami: Waves,
  };

  return (
    <div className="w-full h-full flex flex-col px-10 py-6 gap-4">
      <div className="flex items-end justify-between">
        <div>
          <span className="font-tech text-xs tracking-[0.2em] text-cyan-400 uppercase">
            Act II · Hazard Coverage
          </span>
          <h2 className="font-display text-3xl xl:text-4xl font-bold text-white mt-1">
            Global Disaster Monitoring: Five Hazards
          </h2>
        </div>

        {/* Hazard Selector Pills */}
        <div className="flex items-center gap-2">
          {(Object.keys(HAZARDS_DATA) as HazardType[]).map((key) => {
            const Icon = icons[key];
            const isActive = selected === key;
            return (
              <button
                key={key}
                onClick={() => setSelected(key)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_16px_rgba(34,211,238,0.25)]'
                    : 'bg-slate-900/70 border-slate-700/80 text-slate-300 hover:border-cyan-500/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" style={{ color: HAZARDS_DATA[key].color }} />
                {HAZARDS_DATA[key].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Animated Map + Telemetry Panel */}
      <div className="flex-1 grid grid-cols-12 gap-5 min-h-0">
        <div className="col-span-8 min-h-0 relative">
          <HazardSceneVisual hazard={selected} />
          <div className="absolute top-3 left-3 px-3 py-1 rounded-md bg-slate-950/85 border border-cyan-500/30 text-[11px] font-tech text-cyan-300">
            ILLUSTRATIVE SIMULATION · {active.label.toUpperCase()} SCENE
          </div>
        </div>

        <div className="col-span-4 glass-panel rounded-2xl p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${active.badgeClass}`}>
                {active.label}
              </span>
              <span className="text-xs text-slate-400 font-tech">{active.source}</span>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-white">{active.sampleLocation}</h3>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{active.description}</p>
            </div>

            <div className="space-y-2 pt-1">
              {active.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/80 border border-slate-800"
                >
                  <span className="text-xs text-slate-400">{m.label}</span>
                  <span className="text-xs font-semibold text-white">{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-cyan-950/40 border border-cyan-500/25 p-3 text-[11px] text-cyan-200 leading-relaxed">
            <strong>Official Classification Policy:</strong> Horizon aggregates hazard data from publicly available
            sources and displays official classifications rather than inventing its own warnings.
          </div>
        </div>
      </div>
    </div>
  );
};
