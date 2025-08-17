export interface ChartWheelProps {
  width?: number;
  height?: number;
  planets?: PlanetData;
  houses?: number[];
  ascendant?: number;
  showDegrees?: boolean;
  showHouseNumbers?: boolean;
  showAspects?: boolean;
  aspectFilter?: 'all' | 'major' | 'minor';
}

export interface PlanetData {
  Sun?: number;
  Moon?: number;
  Mercury?: number;
  Venus?: number;
  Mars?: number;
  Jupiter?: number;
  Saturn?: number;
  Uranus?: number;
  Neptune?: number;
  Pluto?: number;
  // Additional bodies
  NorthNode?: number;
  SouthNode?: number;
  Chiron?: number;
  Lilith?: number;
}

// Radii configuration for concentric circles
export const RADII = {
  outer: 290,
  zodiacOuter: 280,
  zodiacInner: 240,
  houseOuter: 240,
  houseInner: 210,
  planetOrbit: 200,
  aspectCircle: 180,
  center: 40
};

// Zodiac configuration
export const ZODIAC_SIGNS = [
  { name: 'Aries', symbol: '♈', element: 'fire', degrees: 0 },
  { name: 'Taurus', symbol: '♉', element: 'earth', degrees: 30 },
  { name: 'Gemini', symbol: '♊', element: 'air', degrees: 60 },
  { name: 'Cancer', symbol: '♋', element: 'water', degrees: 90 },
  { name: 'Leo', symbol: '♌', element: 'fire', degrees: 120 },
  { name: 'Virgo', symbol: '♍', element: 'earth', degrees: 150 },
  { name: 'Libra', symbol: '♎', element: 'air', degrees: 180 },
  { name: 'Scorpio', symbol: '♏', element: 'water', degrees: 210 },
  { name: 'Sagittarius', symbol: '♐', element: 'fire', degrees: 240 },
  { name: 'Capricorn', symbol: '♑', element: 'earth', degrees: 270 },
  { name: 'Aquarius', symbol: '♒', element: 'air', degrees: 300 },
  { name: 'Pisces', symbol: '♓', element: 'water', degrees: 330 }
];

// Element colors (adjusted for light background)
export const ELEMENT_COLORS = {
  fire: '#ef4444',    // Red
  earth: '#a16207',   // Amber/Brown
  air: '#3b82f6',     // Blue
  water: '#10b981'    // Emerald Green
};

// Planet glyphs
export const PLANET_GLYPHS: { [key: string]: string } = {
  Sun: '☉',
  Moon: '☽',
  Mercury: '☿',
  Venus: '♀',
  Mars: '♂',
  Jupiter: '♃',
  Saturn: '♄',
  Uranus: '♅',
  Neptune: '♆',
  Pluto: '♇',
  NorthNode: '☊',
  SouthNode: '☋',
  Chiron: '⚷',
  Lilith: '⚸'
};

// Planet colors
export const PLANET_COLORS: { [key: string]: string } = {
  Sun: '#FFD700',
  Moon: '#C0C0C0',
  Mercury: '#90EE90',
  Venus: '#FFB6C1',
  Mars: '#FF6347',
  Jupiter: '#9370DB',
  Saturn: '#8B4513',
  Uranus: '#40E0D0',
  Neptune: '#4169E1',
  Pluto: '#800080',
  NorthNode: '#FF69B4',
  SouthNode: '#FF69B4',
  Chiron: '#DAA520',
  Lilith: '#8B008B'
};

// Aspect definitions
export const ASPECTS = [
  // Major aspects
  { name: 'conjunction', angle: 0, orb: 10, color: '#FFD700', weight: 2, major: true },
  { name: 'opposition', angle: 180, orb: 10, color: '#FF0000', weight: 2, major: true },
  { name: 'trine', angle: 120, orb: 8, color: '#32CD32', weight: 1.5, major: true },
  { name: 'square', angle: 90, orb: 8, color: '#FF4500', weight: 1.5, major: true },
  { name: 'sextile', angle: 60, orb: 6, color: '#4169E1', weight: 1, major: true },
  
  // Minor aspects
  { name: 'quincunx', angle: 150, orb: 3, color: '#9932CC', weight: 0.8, major: false },
  { name: 'sesquiquadrate', angle: 135, orb: 2, color: '#FF8C00', weight: 0.7, major: false },
  { name: 'semi-square', angle: 45, orb: 2, color: '#FFA500', weight: 0.7, major: false },
  { name: 'semi-sextile', angle: 30, orb: 2, color: '#87CEEB', weight: 0.6, major: false },
  { name: 'quintile', angle: 72, orb: 2, color: '#DAA520', weight: 0.5, major: false },
  { name: 'bi-quintile', angle: 144, orb: 2, color: '#B8860B', weight: 0.5, major: false },
];