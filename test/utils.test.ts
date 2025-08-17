import { describe, it, expect } from 'vitest';
import {
  getPointPosition,
  calculateAspect,
  createArcPath,
  getZodiacSign,
  getDegreeInSign,
  formatDegreeToSign
} from '../src/utils';

describe('Zodiac Calculations', () => {
  describe('getZodiacSign', () => {
    it('should correctly identify zodiac signs from degrees', () => {
      // Test each sign boundary
      expect(getZodiacSign(0)).toBe('Aries');
      expect(getZodiacSign(15)).toBe('Aries');
      expect(getZodiacSign(29.99)).toBe('Aries');
      expect(getZodiacSign(30)).toBe('Taurus');
      expect(getZodiacSign(60)).toBe('Gemini');
      expect(getZodiacSign(90)).toBe('Cancer');
      expect(getZodiacSign(120)).toBe('Leo');
      expect(getZodiacSign(150)).toBe('Virgo');
      expect(getZodiacSign(180)).toBe('Libra');
      expect(getZodiacSign(210)).toBe('Scorpio');
      expect(getZodiacSign(240)).toBe('Sagittarius');
      expect(getZodiacSign(270)).toBe('Capricorn');
      expect(getZodiacSign(300)).toBe('Aquarius');
      expect(getZodiacSign(330)).toBe('Pisces');
      expect(getZodiacSign(359.99)).toBe('Pisces');
    });

    it('should handle degrees > 360', () => {
      expect(getZodiacSign(365)).toBe('Aries'); // 365 % 360 = 5
      expect(getZodiacSign(390)).toBe('Taurus'); // 390 % 360 = 30
      expect(getZodiacSign(720)).toBe('Aries'); // 720 % 360 = 0
    });

    it('should handle negative degrees', () => {
      expect(getZodiacSign(-30)).toBe('Pisces'); // -30 => 330
      expect(getZodiacSign(-90)).toBe('Capricorn'); // -90 => 270
    });
  });

  describe('getDegreeInSign', () => {
    it('should calculate degree within sign correctly', () => {
      expect(getDegreeInSign(0)).toBe(0);
      expect(getDegreeInSign(15)).toBe(15);
      expect(getDegreeInSign(29.5)).toBeCloseTo(29.5);
      expect(getDegreeInSign(30)).toBe(0); // Start of Taurus
      expect(getDegreeInSign(45)).toBe(15); // 15° Taurus
      expect(getDegreeInSign(90)).toBe(0); // Start of Cancer
      expect(getDegreeInSign(125.5)).toBeCloseTo(5.5); // 5°30' Leo
      expect(getDegreeInSign(180)).toBe(0); // Start of Libra
      expect(getDegreeInSign(275.75)).toBeCloseTo(5.75); // 5°45' Capricorn
      expect(getDegreeInSign(359)).toBe(29); // 29° Pisces
    });

    it('should handle degrees > 360', () => {
      expect(getDegreeInSign(365)).toBe(5); // 5° Aries
      expect(getDegreeInSign(390)).toBe(0); // 0° Taurus
    });

    it('should handle negative degrees', () => {
      expect(getDegreeInSign(-5)).toBe(25); // 25° Pisces
      expect(getDegreeInSign(-30)).toBe(0); // 0° Pisces
    });
  });

  describe('formatDegreeToSign', () => {
    it('should format degrees to sign notation correctly', () => {
      expect(formatDegreeToSign(0)).toBe("0°00' Aries");
      expect(formatDegreeToSign(45)).toBe("15°00' Taurus");
      expect(formatDegreeToSign(125.5)).toBe("5°30' Leo");
      expect(formatDegreeToSign(180.25)).toBe("0°15' Libra");
      expect(formatDegreeToSign(275.75)).toBe("5°45' Capricorn");
    });

    it('should handle decimal minutes correctly', () => {
      expect(formatDegreeToSign(30.5)).toBe("0°30' Taurus");
      expect(formatDegreeToSign(90.833333)).toBe("0°49' Cancer"); // 0.833333 * 60 ≈ 50 minutes
    });
  });
});

describe('Aspect Calculations', () => {
  describe('calculateAspect', () => {
    it('should identify conjunctions', () => {
      const aspect = calculateAspect(0, 0);
      expect(aspect).toBeTruthy();
      expect(aspect?.name).toBe('conjunction');
      
      // Within orb
      const aspect2 = calculateAspect(0, 8);
      expect(aspect2?.name).toBe('conjunction');
      
      // Outside orb
      const aspect3 = calculateAspect(0, 11);
      expect(aspect3).toBeNull();
    });

    it('should identify oppositions', () => {
      const aspect = calculateAspect(0, 180);
      expect(aspect?.name).toBe('opposition');
      
      // Within orb
      const aspect2 = calculateAspect(0, 175);
      expect(aspect2?.name).toBe('opposition');
    });

    it('should identify trines', () => {
      const aspect = calculateAspect(0, 120);
      expect(aspect?.name).toBe('trine');
      
      // Within orb
      const aspect2 = calculateAspect(0, 124);
      expect(aspect2?.name).toBe('trine');
    });

    it('should identify squares', () => {
      const aspect = calculateAspect(0, 90);
      expect(aspect?.name).toBe('square');
      
      // Within orb
      const aspect2 = calculateAspect(0, 85);
      expect(aspect2?.name).toBe('square');
    });

    it('should identify sextiles', () => {
      const aspect = calculateAspect(0, 60);
      expect(aspect?.name).toBe('sextile');
      
      // Within orb
      const aspect2 = calculateAspect(0, 64);
      expect(aspect2?.name).toBe('sextile');
    });

    it('should identify minor aspects', () => {
      expect(calculateAspect(0, 150)?.name).toBe('quincunx');
      expect(calculateAspect(0, 135)?.name).toBe('sesquiquadrate');
      expect(calculateAspect(0, 45)?.name).toBe('semi-square');
      expect(calculateAspect(0, 30)?.name).toBe('semi-sextile');
      expect(calculateAspect(0, 72)?.name).toBe('quintile');
      expect(calculateAspect(0, 144)?.name).toBe('bi-quintile');
    });

    it('should handle aspects crossing 0°', () => {
      const aspect = calculateAspect(5, 355);
      expect(aspect?.name).toBe('conjunction'); // 10° apart
      
      const aspect2 = calculateAspect(10, 280);
      expect(aspect2?.name).toBe('square'); // 90° apart
    });

    it('should return null for no aspect', () => {
      expect(calculateAspect(0, 25)).toBeNull();
      expect(calculateAspect(0, 100)).toBeNull();
      expect(calculateAspect(0, 165)).toBeNull();
    });
  });
});

describe('Coordinate Calculations', () => {
  describe('getPointPosition', () => {
    it('should calculate correct positions for cardinal points', () => {
      const cx = 300, cy = 300, radius = 100;
      
      // 0° (top in SVG coordinates)
      const top = getPointPosition(cx, cy, radius, 0);
      expect(top.x).toBeCloseTo(300);
      expect(top.y).toBeCloseTo(200);
      
      // 90° (right)
      const right = getPointPosition(cx, cy, radius, 90);
      expect(right.x).toBeCloseTo(400);
      expect(right.y).toBeCloseTo(300);
      
      // 180° (bottom)
      const bottom = getPointPosition(cx, cy, radius, 180);
      expect(bottom.x).toBeCloseTo(300);
      expect(bottom.y).toBeCloseTo(400);
      
      // 270° (left)
      const left = getPointPosition(cx, cy, radius, 270);
      expect(left.x).toBeCloseTo(200);
      expect(left.y).toBeCloseTo(300);
    });

    it('should handle different radii correctly', () => {
      const cx = 300, cy = 300;
      
      const pos50 = getPointPosition(cx, cy, 50, 45);
      const pos100 = getPointPosition(cx, cy, 100, 45);
      
      // Distance from center should be proportional to radius
      const dist50 = Math.sqrt((pos50.x - cx) ** 2 + (pos50.y - cy) ** 2);
      const dist100 = Math.sqrt((pos100.x - cx) ** 2 + (pos100.y - cy) ** 2);
      
      expect(dist50).toBeCloseTo(50);
      expect(dist100).toBeCloseTo(100);
    });
  });

  describe('createArcPath', () => {
    it('should create valid SVG path string', () => {
      const path = createArcPath(300, 300, 100, 150, 0, 30);
      
      expect(path).toContain('M'); // Move to
      expect(path).toContain('A'); // Arc
      expect(path).toContain('L'); // Line to
      expect(path).toContain('Z'); // Close path
    });

    it('should handle large arc flag correctly', () => {
      // Arc < 180°
      const smallArc = createArcPath(300, 300, 100, 150, 0, 90);
      expect(smallArc).toContain('0 0 1'); // largeArcFlag = 0
      
      // Arc > 180°
      const largeArc = createArcPath(300, 300, 100, 150, 0, 200);
      expect(largeArc).toContain('0 1 1'); // largeArcFlag = 1
    });
  });
});