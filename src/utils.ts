import { ASPECTS } from './constants';

/**
 * Convert polar coordinates to Cartesian coordinates
 * Adjusts for SVG coordinate system where 0° is at top
 */
export const getPointPosition = (
  cx: number, 
  cy: number, 
  radius: number, 
  angleDegrees: number
) => {
  // Adjust for SVG coordinate system (0° = top, clockwise)
  const radians = ((angleDegrees - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy + radius * Math.sin(radians)
  };
};

/**
 * Calculate if two planets form an aspect
 */
export const calculateAspect = (degree1: number, degree2: number) => {
  let angle = Math.abs(degree1 - degree2);
  if (angle > 180) angle = 360 - angle;
  
  for (const aspect of ASPECTS) {
    if (Math.abs(angle - aspect.angle) <= aspect.orb) {
      return aspect;
    }
  }
  return null;
};

/**
 * Create SVG path for an arc segment (used for zodiac signs)
 */
export const createArcPath = (
  cx: number, 
  cy: number, 
  innerRadius: number, 
  outerRadius: number, 
  startAngle: number, 
  endAngle: number
) => {
  const startOuter = getPointPosition(cx, cy, outerRadius, startAngle);
  const endOuter = getPointPosition(cx, cy, outerRadius, endAngle);
  const startInner = getPointPosition(cx, cy, innerRadius, startAngle);
  const endInner = getPointPosition(cx, cy, innerRadius, endAngle);
  
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
  
  return `
    M ${startOuter.x} ${startOuter.y}
    A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endOuter.x} ${endOuter.y}
    L ${endInner.x} ${endInner.y}
    A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${startInner.x} ${startInner.y}
    Z
  `;
};

/**
 * Get zodiac sign from degree (0-359)
 */
export const getZodiacSign = (degree: number): string => {
  const signs = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 
    'Leo', 'Virgo', 'Libra', 'Scorpio',
    'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];
  // Normalize degree to 0-359 range
  const normalizedDegree = ((degree % 360) + 360) % 360;
  const index = Math.floor(normalizedDegree / 30);
  return signs[index];
};

/**
 * Get degree within sign (0-29)
 */
export const getDegreeInSign = (degree: number): number => {
  // Normalize degree to 0-359 range
  const normalizedDegree = ((degree % 360) + 360) % 360;
  return normalizedDegree % 30;
};

/**
 * Format degree to sign notation (e.g., 125.5° => 5°30' Leo)
 */
export const formatDegreeToSign = (degree: number): string => {
  const sign = getZodiacSign(degree);
  const degreeInSign = getDegreeInSign(degree);
  const wholeDegrees = Math.floor(degreeInSign);
  const minutes = Math.floor((degreeInSign - wholeDegrees) * 60);
  return `${wholeDegrees}°${minutes.toString().padStart(2, '0')}' ${sign}`;
};