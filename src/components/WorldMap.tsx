import React from 'react';

export interface MapMarker {
  id: string;
  lat: number;
  lon: number;
  label?: string;
  color?: string;
  type?: 'earthquake' | 'flood' | 'cyclone' | 'volcano' | 'tsunami' | 'safe' | 'info';
  pulse?: boolean;
  onClick?: () => void;
}

export interface MapConnection {
  from: [number, number]; // [lon, lat]
  to: [number, number];
  color?: string;
}

interface WorldMapProps {
  markers?: MapMarker[];
  connections?: MapConnection[];
  showRadar?: boolean;
  showGrid?: boolean;
  highlightZone?: {
    lat: number;
    lon: number;
    radius: number;
    color: string;
  };
  className?: string;
  children?: React.ReactNode;
}

export function projectGeo(lon: number, lat: number): { x: number; y: number } {
  const x = ((lon + 180) / 360) * 1000;
  const y = ((90 - lat) / 180) * 500;
  return { x, y };
}

// Simplified, recognizable equirectangular continent paths (viewBox 0 0 1000 500)
const CONTINENT_PATHS = [
  // North America
  'M 95,78 L 155,62 L 225,58 L 285,72 L 305,98 L 265,128 L 245,155 L 220,178 L 205,212 L 222,230 L 210,242 L 185,222 L 165,195 L 142,175 L 118,142 L 88,118 L 72,95 Z',
  // Greenland
  'M 325,38 L 388,32 L 408,58 L 375,85 L 340,78 Z',
  // South America
  'M 232,250 L 275,248 L 325,275 L 342,315 L 315,365 L 285,415 L 268,452 L 252,445 L 248,385 L 235,335 L 222,285 Z',
  // Europe
  'M 455,105 L 495,88 L 545,78 L 585,92 L 575,125 L 548,142 L 515,148 L 482,145 L 460,132 Z',
  // UK & Ireland
  'M 448,108 L 462,104 L 464,124 L 448,125 Z',
  // Africa
  'M 458,175 L 515,168 L 568,178 L 598,215 L 615,245 L 585,295 L 565,348 L 538,382 L 512,355 L 498,302 L 478,262 L 448,238 L 442,205 Z',
  // Madagascar
  'M 595,315 L 608,312 L 604,352 L 590,350 Z',
  // Asia
  'M 580,82 L 665,68 L 765,72 L 868,85 L 915,105 L 882,135 L 850,158 L 835,195 L 795,218 L 762,235 L 745,265 L 718,248 L 692,262 L 675,232 L 635,215 L 605,195 L 582,165 L 575,130 Z',
  // Japan
  'M 868,142 L 884,132 L 892,155 L 872,175 L 860,168 Z',
  // Indonesia / Maritime SE Asia
  'M 758,268 L 792,272 L 798,286 L 765,284 Z M 812,262 L 838,265 L 836,288 L 814,284 Z M 852,278 L 885,282 L 892,298 L 856,294 Z',
  // Australia
  'M 795,322 L 865,318 L 898,348 L 892,392 L 852,405 L 802,388 L 785,355 Z',
  // New Zealand
  'M 922,395 L 936,388 L 932,422 L 915,425 Z',
];

export const WorldMap: React.FC<WorldMapProps> = ({
  markers = [],
  connections = [],
  showRadar = false,
  showGrid = true,
  highlightZone,
  className = '',
  children,
}) => {
  return (
    <div className={`relative w-full h-full overflow-hidden rounded-xl bg-[#040a18] border border-cyan-500/20 ${className}`}>
      <svg
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
      >
        <defs>
          <radialGradient id="oceanGlow" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#0a1c3a" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0.95" />
          </radialGradient>
          <linearGradient id="landGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#162a4a" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#0d1b33" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="radarSweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(6, 182, 212, 0)" />
            <stop offset="80%" stopColor="rgba(6, 182, 212, 0.14)" />
            <stop offset="100%" stopColor="rgba(34, 211, 238, 0.45)" />
          </linearGradient>
          <filter id="glowSoft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Ocean background */}
        <rect x="0" y="0" width="1000" height="500" fill="url(#oceanGlow)" />

        {/* Lat/Lon glowing graticule */}
        {showGrid && (
          <g stroke="rgba(34, 211, 238, 0.08)" strokeWidth="0.75">
            {[-60, -30, 0, 30, 60].map((lat) => {
              const { y } = projectGeo(0, lat);
              return (
                <line
                  key={`lat-${lat}`}
                  x1="0"
                  y1={y}
                  x2="1000"
                  y2={y}
                  strokeDasharray={lat === 0 ? 'none' : '4 4'}
                  stroke={lat === 0 ? 'rgba(34, 211, 238, 0.18)' : undefined}
                />
              );
            })}
            {[-120, -60, 0, 60, 120].map((lon) => {
              const { x } = projectGeo(lon, 0);
              return <line key={`lon-${lon}`} x1={x} y1="0" x2={x} y2="500" strokeDasharray="4 4" />;
            })}
          </g>
        )}

        {/* Continents */}
        <g>
          {CONTINENT_PATHS.map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="url(#landGrad)"
              stroke="rgba(56, 189, 248, 0.35)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          ))}
        </g>

        {/* Highlight risk zone */}
        {highlightZone && (() => {
          const { x, y } = projectGeo(highlightZone.lon, highlightZone.lat);
          return (
            <g>
              <circle
                cx={x}
                cy={y}
                r={highlightZone.radius}
                fill={highlightZone.color}
                fillOpacity="0.14"
                stroke={highlightZone.color}
                strokeWidth="1.5"
                strokeDasharray="5 3"
              />
            </g>
          );
        })()}

        {/* Data connections */}
        {connections.map((conn, idx) => {
          const p1 = projectGeo(conn.from[0], conn.from[1]);
          const p2 = projectGeo(conn.to[0], conn.to[1]);
          const mx = (p1.x + p2.x) / 2;
          const my = Math.min(p1.y, p2.y) - 40;
          return (
            <path
              key={idx}
              d={`M ${p1.x},${p1.y} Q ${mx},${my} ${p2.x},${p2.y}`}
              fill="none"
              stroke={conn.color || '#22d3ee'}
              strokeWidth="1.4"
              strokeOpacity="0.65"
              strokeDasharray="5 4"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="18"
                to="0"
                dur="1.4s"
                repeatCount="indefinite"
              />
            </path>
          );
        })}

        {/* Radar sweep */}
        {showRadar && (
          <g>
            <rect x="0" y="0" width="120" height="500" fill="url(#radarSweepGrad)">
              <animateTransform
                attributeName="transform"
                type="translate"
                from="-120 0"
                to="1000 0"
                dur="5.5s"
                repeatCount="indefinite"
              />
            </rect>
          </g>
        )}

        {/* Custom SVG overlays passed by slides */}
        {children}

        {/* Markers */}
        {markers.map((m) => {
          const { x, y } = projectGeo(m.lon, m.lat);
          const color =
            m.color ||
            (m.type === 'earthquake'
              ? '#ef4444'
              : m.type === 'flood'
              ? '#38bdf8'
              : m.type === 'cyclone'
              ? '#f97316'
              : m.type === 'volcano'
              ? '#fb923c'
              : m.type === 'tsunami'
              ? '#22d3ee'
              : m.type === 'safe'
              ? '#10b981'
              : '#38bdf8');

          return (
            <g
              key={m.id}
              transform={`translate(${x}, ${y})`}
              onClick={m.onClick}
              className={m.onClick ? 'cursor-pointer' : undefined}
            >
              {m.pulse !== false && (
                <circle r="14" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6">
                  <animate attributeName="r" from="4" to="20" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.85" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
              )}
              <circle r="4.5" fill={color} filter="url(#glowSoft)" />
              <circle r="2" fill="#ffffff" />
              {m.label && (
                <g transform="translate(8, -6)">
                  <rect
                    x="0"
                    y="-9"
                    width={m.label.length * 6.2 + 10}
                    height="15"
                    rx="3"
                    fill="rgba(3, 7, 18, 0.85)"
                    stroke={color}
                    strokeOpacity="0.5"
                    strokeWidth="0.7"
                  />
                  <text x="5" y="1" fill="#e2e8f0" fontSize="9.5" fontFamily="Inter, sans-serif">
                    {m.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
