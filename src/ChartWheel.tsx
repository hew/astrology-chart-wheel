import React, { useState } from 'react';
import { 
  ChartWheelProps, 
  PlanetData,
  RADII,
  ZODIAC_SIGNS,
  ELEMENT_COLORS,
  PLANET_GLYPHS,
  PLANET_COLORS,
  ASPECTS
} from './constants';
import { 
  getPointPosition, 
  calculateAspect, 
  createArcPath 
} from './utils';

export const ChartWheel: React.FC<ChartWheelProps> = ({ 
  width = 600, 
  height = 600,
  planets = {},
  houses = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330], // Default equal houses
  ascendant = 0,
  showDegrees = true,
  showHouseNumbers = true,
  showAspects = true,
  aspectFilter = 'all' // 'all', 'major', 'minor'
}) => {
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);
  const [hoveredSign, setHoveredSign] = useState<string | null>(null);
  const [hoveredAspect, setHoveredAspect] = useState<number | null>(null);
  
  const cx = width / 2;
  const cy = height / 2;
  
  // Scale radii based on component size
  const scale = Math.min(width, height) / 600;
  const r = (radius: number) => radius * scale;
  
  // Calculate aspects between all planets
  const aspects: Array<{planet1: string, planet2: string, aspect: typeof ASPECTS[0]}> = [];
  const planetEntries = Object.entries(planets).filter(([_, deg]) => deg !== undefined);
  
  for (let i = 0; i < planetEntries.length; i++) {
    for (let j = i + 1; j < planetEntries.length; j++) {
      const [planet1, degree1] = planetEntries[i];
      const [planet2, degree2] = planetEntries[j];
      const aspect = calculateAspect(degree1!, degree2!);
      if (aspect) {
        if (aspectFilter === 'all' || 
            (aspectFilter === 'major' && aspect.major) ||
            (aspectFilter === 'minor' && !aspect.major)) {
          aspects.push({ planet1, planet2, aspect });
        }
      }
    }
  }

  return (
    <div className="astrology-chart-wheel">
      <svg 
        width={width} 
        height={height} 
        viewBox={`0 0 ${width} ${height}`}
        style={{ maxWidth: '100%', height: 'auto' }}
      >
        {/* Background */}
        <rect width={width} height={height} fill="#fff" />
        
        {/* Outer circles */}
        <g id="circles">
          <circle cx={cx} cy={cy} r={r(RADII.outer)} fill="none" stroke="#d1d5db" strokeWidth="2" />
          <circle cx={cx} cy={cy} r={r(RADII.zodiacOuter)} fill="none" stroke="#e5e7eb" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={r(RADII.zodiacInner)} fill="none" stroke="#e5e7eb" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={r(RADII.houseInner)} fill="none" stroke="#e5e7eb" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={r(RADII.planetOrbit)} fill="none" stroke="#d1d5db" strokeWidth="0.5" strokeDasharray="2,4" />
          <circle cx={cx} cy={cy} r={r(RADII.aspectCircle)} fill="none" stroke="#e5e7eb" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={r(RADII.center)} fill="#f9fafb" stroke="#d1d5db" strokeWidth="1" />
        </g>

        {/* Zodiac sign segments */}
        <g id="zodiac-signs">
          {ZODIAC_SIGNS.map((sign) => {
            const startAngle = sign.degrees;
            const endAngle = startAngle + 30;
            const midAngle = startAngle + 15;
            
            return (
              <g key={sign.name}>
                <path
                  d={createArcPath(cx, cy, r(RADII.zodiacInner), r(RADII.zodiacOuter), startAngle, endAngle)}
                  fill={ELEMENT_COLORS[sign.element as keyof typeof ELEMENT_COLORS]}
                  fillOpacity={hoveredSign === sign.name ? 0.3 : 0.15}
                  stroke={ELEMENT_COLORS[sign.element as keyof typeof ELEMENT_COLORS]}
                  strokeWidth="0.5"
                  strokeOpacity={0.5}
                  style={{ cursor: 'pointer', transition: 'fill-opacity 0.2s' }}
                  onMouseEnter={() => setHoveredSign(sign.name)}
                  onMouseLeave={() => setHoveredSign(null)}
                />
                
                <line
                  x1={getPointPosition(cx, cy, r(RADII.zodiacInner), startAngle).x}
                  y1={getPointPosition(cx, cy, r(RADII.zodiacInner), startAngle).y}
                  x2={getPointPosition(cx, cy, r(RADII.zodiacOuter), startAngle).x}
                  y2={getPointPosition(cx, cy, r(RADII.zodiacOuter), startAngle).y}
                  stroke="#9ca3af"
                  strokeWidth="1"
                />
                
                <text
                  x={getPointPosition(cx, cy, r((RADII.zodiacInner + RADII.zodiacOuter) / 2), midAngle).x}
                  y={getPointPosition(cx, cy, r((RADII.zodiacInner + RADII.zodiacOuter) / 2), midAngle).y}
                  fill={ELEMENT_COLORS[sign.element as keyof typeof ELEMENT_COLORS]}
                  fontSize="18"
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {sign.symbol}
                </text>
              </g>
            );
          })}
        </g>
        
        {/* House cusps and numbers */}
        <g id="houses">
          {houses.map((houseCusp, index) => {
            const houseNumber = index + 1;
            const nextCusp = houses[(index + 1) % 12];
            const midAngle = nextCusp > houseCusp 
              ? (houseCusp + nextCusp) / 2 
              : (houseCusp + (nextCusp + 360)) / 2;
            
            return (
              <g key={`house-${houseNumber}`}>
                <line
                  x1={getPointPosition(cx, cy, r(RADII.center), houseCusp + ascendant).x}
                  y1={getPointPosition(cx, cy, r(RADII.center), houseCusp + ascendant).y}
                  x2={getPointPosition(cx, cy, r(RADII.houseInner), houseCusp + ascendant).x}
                  y2={getPointPosition(cx, cy, r(RADII.houseInner), houseCusp + ascendant).y}
                  stroke="#9ca3af"
                  strokeWidth="1"
                  strokeDasharray={[1, 4, 7, 10].includes(houseNumber) ? "0" : "2,2"}
                />
                
                {showHouseNumbers && (
                  <text
                    x={getPointPosition(cx, cy, r((RADII.houseInner + RADII.houseOuter) / 2), midAngle + ascendant).x}
                    y={getPointPosition(cx, cy, r((RADII.houseInner + RADII.houseOuter) / 2), midAngle + ascendant).y}
                    fill="#6b7280"
                    fontSize="14"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {houseNumber}
                  </text>
                )}
                
                {/* Angle markers */}
                {houseNumber === 1 && (
                  <text
                    x={getPointPosition(cx, cy, r(RADII.houseInner - 15), houseCusp + ascendant).x}
                    y={getPointPosition(cx, cy, r(RADII.houseInner - 15), houseCusp + ascendant).y}
                    fill="#1f2937"
                    fontSize="12"
                    fontWeight="bold"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    AC
                  </text>
                )}
                {houseNumber === 7 && (
                  <text
                    x={getPointPosition(cx, cy, r(RADII.houseInner - 15), houseCusp + ascendant).x}
                    y={getPointPosition(cx, cy, r(RADII.houseInner - 15), houseCusp + ascendant).y}
                    fill="#1f2937"
                    fontSize="12"
                    fontWeight="bold"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    DC
                  </text>
                )}
                {houseNumber === 10 && (
                  <text
                    x={getPointPosition(cx, cy, r(RADII.houseInner - 15), houseCusp + ascendant).x}
                    y={getPointPosition(cx, cy, r(RADII.houseInner - 15), houseCusp + ascendant).y}
                    fill="#1f2937"
                    fontSize="12"
                    fontWeight="bold"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    MC
                  </text>
                )}
                {houseNumber === 4 && (
                  <text
                    x={getPointPosition(cx, cy, r(RADII.houseInner - 15), houseCusp + ascendant).x}
                    y={getPointPosition(cx, cy, r(RADII.houseInner - 15), houseCusp + ascendant).y}
                    fill="#1f2937"
                    fontSize="12"
                    fontWeight="bold"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    IC
                  </text>
                )}
              </g>
            );
          })}
        </g>
        
        {/* Aspect lines */}
        {showAspects && (
          <g id="aspects">
            {aspects.map(({ planet1, planet2, aspect }, index) => {
              const deg1 = planets[planet1 as keyof PlanetData]!;
              const deg2 = planets[planet2 as keyof PlanetData]!;
              const pos1 = getPointPosition(cx, cy, r(RADII.aspectCircle), deg1);
              const pos2 = getPointPosition(cx, cy, r(RADII.aspectCircle), deg2);
              
              return (
                <g key={`aspect-${index}`}>
                  <line
                    x1={pos1.x}
                    y1={pos1.y}
                    x2={pos2.x}
                    y2={pos2.y}
                    stroke={aspect.color}
                    strokeWidth={hoveredAspect === index ? aspect.weight * 1.5 : aspect.weight}
                    opacity={hoveredAspect === index ? 0.9 : (aspect.major ? 0.6 : 0.4)}
                    strokeDasharray={
                      !aspect.major ? '3,3' :
                      aspect.name === 'sextile' ? '5,5' :
                      undefined
                    }
                    style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={() => setHoveredAspect(index)}
                    onMouseLeave={() => setHoveredAspect(null)}
                  />
                  
                  {hoveredAspect === index && (
                    <g>
                      <rect
                        x={(pos1.x + pos2.x) / 2 - 60}
                        y={(pos1.y + pos2.y) / 2 - 12}
                        width={120}
                        height={24}
                        fill="#1f2937"
                        stroke="#9ca3af"
                        rx={3}
                        opacity={0.95}
                      />
                      <text
                        x={(pos1.x + pos2.x) / 2}
                        y={(pos1.y + pos2.y) / 2 + 2}
                        fill="white"
                        fontSize="11"
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {planet1} {aspect.name} {planet2}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        )}
        
        {/* Planets */}
        <g id="planets">
          {Object.entries(planets).map(([planetName, degree]) => {
            if (degree === undefined) return null;
            
            const position = getPointPosition(cx, cy, r(RADII.planetOrbit), degree);
            const glyph = PLANET_GLYPHS[planetName] || planetName[0];
            const color = PLANET_COLORS[planetName] || '#374151';
            
            return (
              <g 
                key={planetName}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredPlanet(planetName)}
                onMouseLeave={() => setHoveredPlanet(null)}
              >
                <circle
                  cx={position.x}
                  cy={position.y}
                  r={hoveredPlanet === planetName ? 5 : 3}
                  fill={color}
                  stroke={color}
                  strokeWidth={hoveredPlanet === planetName ? 2 : 1}
                  style={{ transition: 'all 0.2s' }}
                />
                
                <text
                  x={position.x}
                  y={position.y - 10}
                  fill={color}
                  fontSize={hoveredPlanet === planetName ? 20 : 16}
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={{ transition: 'font-size 0.2s' }}
                >
                  {glyph}
                </text>
                
                {hoveredPlanet === planetName && (
                  <g>
                    <rect
                      x={position.x - 40}
                      y={position.y - 35}
                      width={80}
                      height={20}
                      fill="#1f2937"
                      stroke="#9ca3af"
                      rx={3}
                    />
                    <text
                      x={position.x}
                      y={position.y - 22}
                      fill="white"
                      fontSize="11"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {planetName}: {degree.toFixed(1)}°
                    </text>
                  </g>
                )}
                
                <line
                  x1={position.x}
                  y1={position.y}
                  x2={getPointPosition(cx, cy, r(RADII.aspectCircle), degree).x}
                  y2={getPointPosition(cx, cy, r(RADII.aspectCircle), degree).y}
                  stroke={color}
                  strokeWidth="0.5"
                  opacity="0.5"
                />
              </g>
            );
          })}
        </g>
        
        {/* Degree markings */}
        {showDegrees && (
          <g id="degree-markings">
            {Array.from({ length: 360 }, (_, i) => {
              const isDegree10 = i % 10 === 0;
              const isDegree30 = i % 30 === 0;
              const isDegree5 = i % 5 === 0;
              
              if (!isDegree5) return null;
              
              const innerRadius = isDegree30 ? r(RADII.outer - 10) : 
                                 isDegree10 ? r(RADII.outer - 7) : 
                                 r(RADII.outer - 4);
              
              const start = getPointPosition(cx, cy, r(RADII.outer), i);
              const end = getPointPosition(cx, cy, innerRadius, i);
              
              return (
                <g key={`deg-${i}`}>
                  <line
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    stroke={isDegree30 ? "#6b7280" : isDegree10 ? "#9ca3af" : "#d1d5db"}
                    strokeWidth={isDegree30 ? "1.5" : "0.5"}
                  />
                  {isDegree30 && (
                    <text
                      x={getPointPosition(cx, cy, r(RADII.outer + 15), i).x}
                      y={getPointPosition(cx, cy, r(RADII.outer + 15), i).y}
                      fill="#6b7280"
                      fontSize="10"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {i}°
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
};