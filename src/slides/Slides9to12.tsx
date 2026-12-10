import React from 'react';
import {
  Activity,
  CloudRain,
  Wind,
  AlertCircle,
  CheckCircle2,
  Compass,
  Sparkles,
  ShieldAlert,
  Database,
  Globe,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { WorldMap, projectGeo } from '../components/WorldMap';
import { Globe3D } from '../components/Globe3D';
import { EVALUATION_TARGETS, TEAM_INFO } from '../data/presentationData';

/* -------------------------------------------------------------------------- */
/* SLIDE 9 — EARLY WARNING: DETECTING VS FORECASTING                          */
/* -------------------------------------------------------------------------- */
export const Slide9DetectVsForecast: React.FC = () => {
  const eqPt = projectGeo(142.4, 38.3);
  const rainPt = projectGeo(85.8, 20.3);

  return (
    <div className="w-full h-full flex flex-col px-10 py-6 gap-4">
      <div className="flex items-end justify-between">
        <div>
          <span className="font-tech text-xs tracking-[0.2em] text-cyan-400 uppercase">
            Act IV · Scientific Integrity
          </span>
          <h2 className="font-display text-3xl xl:text-4xl font-bold text-white mt-1">
            Early Warning: Detecting vs. Forecasting
          </h2>
        </div>
        <span className="text-xs px-3 py-1.5 rounded-lg bg-red-500/15 border border-red-500/35 text-red-200 font-medium">
          Horizon never claims to predict earthquakes
        </span>
      </div>

      {/* Split Screen */}
      <div className="flex-1 grid grid-cols-2 gap-5 min-h-0">
        {/* LEFT: DETECTION */}
        <div className="glass-panel-danger rounded-2xl p-5 flex flex-col gap-3 min-h-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded bg-red-500/25 border border-red-500/50 font-tech text-xs text-red-200">
                OBSERVED ALERT
              </span>
              <h3 className="font-display text-xl font-bold text-white">Real-Time Detection</h3>
            </div>
            <Activity className="w-5 h-5 text-red-400" />
          </div>

          <div className="flex-1 min-h-0">
            <WorldMap
              markers={[{ id: 'obs-eq', lat: 38.3, lon: 142.4, type: 'earthquake', label: 'Observed Epicentre' }]}
            >
              <g transform={`translate(${eqPt.x}, ${eqPt.y})`}>
                <circle r="24" fill="none" stroke="#ef4444" strokeWidth="2">
                  <animate attributeName="r" from="6" to="58" dur="2.2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.9" to="0" dur="2.2s" repeatCount="indefinite" />
                </circle>
              </g>
            </WorldMap>
          </div>

          <div className="space-y-2 text-xs text-slate-200">
            <p className="leading-relaxed">
              Identifies <strong>observed or ongoing events</strong> immediately after external feeds (USGS, GDACS,
              PTWC) publish official detections.
            </p>
            <div className="rounded-lg bg-red-950/60 border border-red-500/35 px-3 py-2 text-red-200">
              <strong>Crucial Distinction:</strong> Earthquakes cannot be reliably forecast; Horizon only reports
              confirmed seismic detections.
            </div>
          </div>
        </div>

        {/* RIGHT: FORECASTING */}
        <div className="glass-panel rounded-2xl p-5 flex flex-col gap-3 min-h-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded bg-cyan-500/20 border border-cyan-400/50 font-tech text-xs text-cyan-200">
                FORECAST ALERT
              </span>
              <h3 className="font-display text-xl font-bold text-white">Weather-Driven Forecasting</h3>
            </div>
            <CloudRain className="w-5 h-5 text-cyan-400" />
          </div>

          <div className="flex-1 min-h-0">
            <WorldMap
              showRadar
              highlightZone={{ lat: 20.3, lon: 85.8, radius: 48, color: '#38bdf8' }}
              markers={[{ id: 'fc-rain', lat: 20.3, lon: 85.8, type: 'flood', label: '48h Flood-Risk Zone' }]}
            >
              {/* Animated rain/cloud particles */}
              <g transform={`translate(${rainPt.x}, ${rainPt.y})`}>
                {[-18, -6, 6, 18].map((dx, i) => (
                  <line
                    key={i}
                    x1={dx}
                    y1="-14"
                    x2={dx - 4}
                    y2="-2"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <animate
                      attributeName="y1"
                      values="-18;4;-18"
                      dur="1.1s"
                      begin={`${i * 0.2}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="y2"
                      values="-6;16;-6"
                      dur="1.1s"
                      begin={`${i * 0.2}s`}
                      repeatCount="indefinite"
                    />
                  </line>
                ))}
              </g>
            </WorldMap>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-slate-900/80 border border-cyan-500/25 px-3 py-2 flex items-center gap-2">
              <CloudRain className="w-4 h-4 text-sky-400 shrink-0" />
              <span>
                Rain Probability <strong>≥ 70%</strong>
              </span>
            </div>
            <div className="rounded-lg bg-slate-900/80 border border-cyan-500/25 px-3 py-2 flex items-center gap-2">
              <Wind className="w-4 h-4 text-orange-400 shrink-0" />
              <span>
                Wind Gusts <strong>≥ 60 km/h</strong>
              </span>
            </div>
            <div className="col-span-2 rounded-lg bg-cyan-950/40 border border-cyan-500/25 px-3 py-2 text-cyan-100">
              <strong>48-Hour Hourly Forecast Layer:</strong> Uses meteorological forecast APIs (Open-Meteo) for
              short-term flood and storm risk display.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 10 — RESULTS AND SCIENTIFIC VALIDATION                               */
/* -------------------------------------------------------------------------- */
const EQ_ENERGY_CHART = [
  { mag: 'M 4', logE: 10.8, label: '6.31×10¹⁰ J' },
  { mag: 'M 5', logE: 12.3, label: '2.00×10¹² J' },
  { mag: 'M 6', logE: 13.8, label: '6.31×10¹³ J' },
  { mag: 'M 7', logE: 15.3, label: '2.00×10¹⁵ J' },
  { mag: 'M 8', logE: 16.8, label: '6.31×10¹⁶ J' },
];

const TSUNAMI_DEPTH_CHART = [
  { depth: '200 m', minutes: 376.3 },
  { depth: '500 m', minutes: 238.0 },
  { depth: '1,000 m', minutes: 168.3 },
  { depth: '2,000 m', minutes: 119.0 },
  { depth: '4,000 m', minutes: 84.1 },
];

export const Slide10Validation: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col px-10 py-6 gap-4">
      <div className="flex items-end justify-between">
        <div>
          <span className="font-tech text-xs tracking-[0.2em] text-cyan-400 uppercase">
            Act IV · Scientific Validation &amp; Benchmarks
          </span>
          <h2 className="font-display text-3xl xl:text-4xl font-bold text-white mt-1">
            Results and Scientific Validation
          </h2>
        </div>
        <span className="text-xs px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-emerald-200">
          Calculator outputs verified against independent scripts &amp; hand calculations
        </span>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-4 min-h-0">
        {/* Left: Two Validated Scientific Graphs */}
        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          {/* Graph 1: Earthquake Magnitude vs Energy */}
          <div className="flex-1 glass-panel rounded-xl p-3.5 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-display text-sm font-bold text-white">
                Earthquake Magnitude vs. log₁₀ Energy (J)
              </h3>
              <span className="text-[11px] font-semibold text-orange-300">
                +1.0 Magnitude ≈ 31.6× Energy (M6: 6.31×10¹³ J → M7: 2.00×10¹⁵ J)
              </span>
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={EQ_ENERGY_CHART}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="mag" stroke="#94a3b8" fontSize={11} />
                  <YAxis domain={[9, 18]} stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid rgba(34,211,238,0.3)',
                      fontSize: '11px',
                    }}
                  />
                  <Bar dataKey="logE" name="log10(Energy J)" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Graph 2: Tsunami Travel Time vs Ocean Depth */}
          <div className="flex-1 glass-panel rounded-xl p-3.5 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-display text-sm font-bold text-white">
                Tsunami Travel Time (1,000 km) vs. Ocean Depth
              </h3>
              <span className="text-[11px] font-semibold text-cyan-300">
                4,000 m: ~84.1 min · 200 m: ~376 min
              </span>
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={TSUNAMI_DEPTH_CHART}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="depth" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} unit="m" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid rgba(34,211,238,0.3)',
                      fontSize: '11px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="minutes"
                    name="Travel Time (min)"
                    stroke="#22d3ee"
                    strokeWidth={3}
                    dot={{ r: 4, fill: '#22d3ee' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right: Evaluation Targets */}
        <div className="col-span-5 glass-panel rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3 mb-3">
              <div>
                <span className="font-tech text-[11px] text-amber-300 uppercase">Evaluation Plan</span>
                <h3 className="font-display text-xl font-bold text-white">Evaluation Targets</h3>
              </div>
              <span className="px-2.5 py-1 rounded bg-amber-500/15 border border-amber-400/35 text-[10px] font-semibold text-amber-200">
                TARGET BENCHMARKS
              </span>
            </div>

            <div className="space-y-2.5">
              {EVALUATION_TARGETS.map((item) => (
                <div
                  key={item.metric}
                  className="rounded-xl bg-slate-900/80 border border-slate-800 px-4 py-2.5 flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold text-white">{item.metric}</div>
                    <div className="text-[10px] text-slate-400">{item.note}</div>
                  </div>
                  <span className="font-display text-lg font-bold text-cyan-300">{item.target}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-amber-950/40 border border-amber-500/30 p-3 text-[11px] text-amber-100 leading-relaxed">
            <strong>Methodological Note:</strong> These metrics represent target benchmarks in the paper&apos;s
            evaluation plan rather than completed experimental measurements.
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 11 — LIMITATIONS, IMPACT AND FUTURE SCOPE                            */
/* -------------------------------------------------------------------------- */
export const Slide11LimitationsFuture: React.FC = () => {
  const limitations = [
    'External API availability and schema changes.',
    'Emergency contact directories require ongoing maintenance.',
    'Calculators are approximate and educational.',
    'Horizon does not replace official disaster authorities.',
    'Usability and performance evaluation remains to be completed.',
    'Earthquake forecasting is not reliable.',
  ];

  const futureScope = [
    'Location-based hazard notifications.',
    'Multilingual interface and alert support.',
    'Offline access to emergency safety guidance.',
    'Landslide risk calculators.',
    'Extreme heat risk calculators.',
    'Full empirical usability and performance evaluation.',
  ];

  return (
    <div className="w-full h-full flex flex-col px-10 py-6 gap-4">
      <div>
        <span className="font-tech text-xs tracking-[0.2em] text-emerald-400 uppercase">
          Act V · Scientific Honesty &amp; Roadmap
        </span>
        <h2 className="font-display text-3xl xl:text-4xl font-bold text-white mt-1">
          Limitations, Impact &amp; Future Scope
        </h2>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-4 min-h-0">
        {/* Limitations */}
        <div className="col-span-4 glass-panel-danger rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-orange-400" />
              <h3 className="font-display text-lg font-bold text-white">Current Limitations</h3>
            </div>
            <ul className="space-y-2.5">
              {limitations.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Center Resilience Globe */}
        <div className="col-span-4 glass-panel rounded-2xl p-3 flex flex-col items-center justify-center relative">
          <div className="w-full h-full min-h-[220px]">
            <Globe3D mode="resilience" showArcs rotationSpeed={0.0028} />
          </div>
          <div className="absolute bottom-3 px-3 py-1 rounded-full bg-slate-950/85 border border-emerald-500/35 text-[10px] font-tech text-emerald-300">
            FROM CRISIS TO RESILIENCE
          </div>
        </div>

        {/* Future Scope */}
        <div className="col-span-4 glass-panel-emerald rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Compass className="w-5 h-5 text-emerald-400" />
              <h3 className="font-display text-lg font-bold text-white">Future Developments</h3>
            </div>
            <ul className="space-y-2.5">
              {futureScope.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Closing Message */}
      <div className="glass-panel rounded-xl px-6 py-3 text-center">
        <p className="font-display text-sm xl:text-base font-medium text-cyan-200 italic">
          &ldquo;Technology cannot prevent every disaster. But accessible information can help people prepare,
          respond, and understand.&rdquo;
        </p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 12 — CONCLUSION AND THANK YOU                                        */
/* -------------------------------------------------------------------------- */
export const Slide12Conclusion: React.FC = () => {
  const contributions = [
    {
      num: '01',
      title: 'Unified Real-Time Disaster Information',
      desc: 'Normalises multi-agency hazard feeds into one coherent geospatial platform.',
      icon: Globe,
    },
    {
      num: '02',
      title: 'Public Safety & Emergency Guidance',
      desc: 'Delivers country-specific emergency contacts and Before/During/After instructions.',
      icon: ShieldAlert,
    },
    {
      num: '03',
      title: 'Scientific Analysis & Six Calculators',
      desc: 'Empowers exploration via historical archives, CSV exports, and physical models.',
      icon: Database,
    },
  ];

  return (
    <div className="w-full h-full flex items-center justify-between px-10 py-6 gap-6">
      {/* Left Content */}
      <div className="w-[56%] flex flex-col justify-between h-full py-2">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[11px] font-tech text-emerald-300 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            CONCLUSION &amp; CONTRIBUTIONS
          </div>
          <h2 className="font-display text-5xl font-bold text-white tracking-tight">HORIZON</h2>
          <p className="text-lg text-cyan-300 font-medium mt-1">
            &ldquo;From Global Data to Disaster Intelligence.&rdquo;
          </p>
        </div>

        {/* Three Central Contributions */}
        <div className="space-y-3 my-3">
          {contributions.map((c) => (
            <div key={c.num} className="glass-panel-emerald rounded-xl p-3.5 flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
                <c.icon className="w-4 h-4 text-emerald-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-tech text-[11px] text-emerald-400">{c.num}</span>
                  <h3 className="font-display text-sm font-bold text-white">{c.title}</h3>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Credits & Thank You */}
        <div className="glass-panel rounded-xl p-4 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs text-slate-300">
              <span className="text-slate-400">Presented to: </span>
              <strong className="text-emerald-300">{TEAM_INFO.presentedTo}</strong>
            </div>
            <div className="text-[11px] text-slate-200 leading-snug">
              <span className="text-slate-400">Presented by: </span>
              {TEAM_INFO.teamMembers.join(' | ')}
            </div>
            <div className="text-[11px] text-slate-400">
              {TEAM_INFO.department} · Lovely Professional University
            </div>
          </div>

          <div className="text-right shrink-0 border-l border-cyan-500/20 pl-4">
            <div className="font-display text-2xl font-bold text-white tracking-wide">THANK YOU</div>
            <div className="text-xs text-cyan-300 font-medium">Questions &amp; Discussion</div>
          </div>
        </div>
      </div>

      {/* Right Resilience Globe */}
      <div className="w-[42%] h-[90%] relative flex items-center justify-center">
        <Globe3D mode="resilience" showArcs rotationSpeed={0.0024} />
        <div className="pointer-events-none absolute bottom-4 px-3.5 py-1 rounded-full bg-slate-950/85 border border-emerald-500/35 text-[11px] font-tech text-emerald-300">
          CONNECTED GLOBAL RESILIENCE NETWORK
        </div>
      </div>
    </div>
  );
};
