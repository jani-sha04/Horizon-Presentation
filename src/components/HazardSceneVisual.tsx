import React from 'react';
import { HazardType, HAZARDS_DATA } from '../data/presentationData';
import { WorldMap, projectGeo } from './WorldMap';

interface HazardSceneVisualProps {
  hazard: HazardType;
}

export const HazardSceneVisual: React.FC<HazardSceneVisualProps> = ({ hazard }) => {
  const data = HAZARDS_DATA[hazard];
  const { x, y } = projectGeo(data.lon, data.lat);

  return (
    <div className="relative w-full h-full">
      <WorldMap
        showRadar={hazard === 'cyclone'}
        highlightZone={{
          lat: data.lat,
          lon: data.lon,
          radius: hazard === 'tsunami' ? 52 : hazard === 'cyclone' ? 42 : 34,
          color: data.color,
        }}
        markers={[
          {
            id: hazard,
            lat: data.lat,
            lon: data.lon,
            type: hazard,
            label: data.sampleLocation,
          },
        ]}
      >
        {/* EARTHQUAKE: Concentric seismic P/S waves */}
        {hazard === 'earthquake' && (
          <g transform={`translate(${x}, ${y})`}>
            {[0, 0.7, 1.4].map((delay, i) => (
              <circle
                key={i}
                r="10"
                fill="none"
                stroke="#ef4444"
                strokeWidth={2 - i * 0.4}
                opacity="0.8"
              >
                <animate attributeName="r" from="6" to="68" dur="2.4s" begin={`${delay}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.9" to="0" dur="2.4s" begin={`${delay}s`} repeatCount="indefinite" />
              </circle>
            ))}
          </g>
        )}

        {/* FLOOD: Expanding river network & rising inundation */}
        {hazard === 'flood' && (
          <g transform={`translate(${x}, ${y})`}>
            <path
              d="M -45,-15 Q -15,-8 0,0 T 42,14"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.75"
            >
              <animate attributeName="stroke-width" values="3;10;3" dur="2.8s" repeatCount="indefinite" />
            </path>
            <ellipse cx="0" cy="0" rx="22" ry="12" fill="#0ea5e9" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.2">
              <animate attributeName="rx" values="16;34;16" dur="3s" repeatCount="indefinite" />
              <animate attributeName="ry" values="8;18;8" dur="3s" repeatCount="indefinite" />
            </ellipse>
          </g>
        )}

        {/* CYCLONE: Rotating spiral & projected trajectory */}
        {hazard === 'cyclone' && (
          <g>
            <path
              d={`M ${x + 35},${y + 32} Q ${x + 15},${y + 12} ${x},${y} T ${x - 28},${y - 28}`}
              fill="none"
              stroke="#f97316"
              strokeWidth="2"
              strokeDasharray="5 4"
            >
              <animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.2s" repeatCount="indefinite" />
            </path>
            <g transform={`translate(${x}, ${y})`}>
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 0 0"
                  to="-360 0 0"
                  dur="3s"
                  repeatCount="indefinite"
                />
                <path
                  d="M 0,0 C 12,-18 32,-12 28,8 C 24,24 6,30 -10,20 M 0,0 C -12,18 -32,12 -28,-8 C -24,-24 -6,-30 10,-20"
                  fill="none"
                  stroke="#fb923c"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle r="5" fill="#fff" opacity="0.85" />
              </g>
            </g>
          </g>
        )}

        {/* VOLCANO: Glowing eruption & rising ash plume */}
        {hazard === 'volcano' && (
          <g transform={`translate(${x}, ${y})`}>
            <polygon points="-14,14 0,-8 14,14" fill="#7c2d12" stroke="#fb923c" strokeWidth="1.5" />
            {[0, 0.6, 1.2].map((delay, i) => (
              <circle key={i} cx={i * 4 - 4} cy="-12" r="5" fill="#fb923c" opacity="0.7">
                <animate attributeName="cy" values="-10;-48" dur="2.2s" begin={`${delay}s`} repeatCount="indefinite" />
                <animate attributeName="r" values="4;14" dur="2.2s" begin={`${delay}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.85;0" dur="2.2s" begin={`${delay}s`} repeatCount="indefinite" />
              </circle>
            ))}
          </g>
        )}

        {/* TSUNAMI: Expanding ocean wave fronts toward coastline */}
        {hazard === 'tsunami' && (
          <g transform={`translate(${x}, ${y})`}>
            {[0, 0.8, 1.6].map((delay, i) => (
              <path
                key={i}
                d="M -25,-25 A 35,35 0 0,1 25,25"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <animateTransform
                  attributeName="transform"
                  type="scale"
                  from="0.4"
                  to="2.2"
                  dur="2.4s"
                  begin={`${delay}s`}
                  repeatCount="indefinite"
                />
                <animate attributeName="opacity" values="0.95;0" dur="2.4s" begin={`${delay}s`} repeatCount="indefinite" />
              </path>
            ))}
          </g>
        )}
      </WorldMap>
    </div>
  );
};
