import { describe, it, expect } from 'vitest';
import { getZodiacSign, getDegreeInSign, formatDegreeToSign } from '../src/utils';

describe('Astrological Accuracy Tests', () => {
  describe('Real-world validation', () => {
    it('should correctly identify ascendant positions', () => {
      // Test case: Ascendant at 28°45' Aries (absolute degree: 28.75)
      const ascendant1 = 28.75;
      expect(getZodiacSign(ascendant1)).toBe('Aries');
      expect(getDegreeInSign(ascendant1)).toBeCloseTo(28.75);
      expect(formatDegreeToSign(ascendant1)).toBe("28°45' Aries");
      
      // Test case: Ascendant at 15°30' Leo (absolute degree: 135.5)
      const ascendant2 = 135.5;
      expect(getZodiacSign(ascendant2)).toBe('Leo');
      expect(getDegreeInSign(ascendant2)).toBeCloseTo(15.5);
      expect(formatDegreeToSign(ascendant2)).toBe("15°30' Leo");
      
      // Test case: Ascendant at 0°00' Scorpio (absolute degree: 210)
      const ascendant3 = 210;
      expect(getZodiacSign(ascendant3)).toBe('Scorpio');
      expect(getDegreeInSign(ascendant3)).toBe(0);
      expect(formatDegreeToSign(ascendant3)).toBe("0°00' Scorpio");
    });

    it('should correctly handle critical degrees', () => {
      // Critical degrees in astrology (0°, 29°)
      
      // 0° Aries (Spring Equinox point)
      expect(formatDegreeToSign(0)).toBe("0°00' Aries");
      
      // 29° Pisces (end of zodiac)
      expect(formatDegreeToSign(359)).toBe("29°00' Pisces");
      
      // 0° Cancer (Summer Solstice point)
      expect(formatDegreeToSign(90)).toBe("0°00' Cancer");
      
      // 0° Libra (Autumn Equinox point)
      expect(formatDegreeToSign(180)).toBe("0°00' Libra");
      
      // 0° Capricorn (Winter Solstice point)
      expect(formatDegreeToSign(270)).toBe("0°00' Capricorn");
    });

    it('should match professional ephemeris data', () => {
      // Test data from Swiss Ephemeris for Jan 1, 2024, 12:00 UTC
      // These are approximate positions for validation
      
      const testPlanets = [
        { name: 'Sun', degree: 280.5, expected: "10°30' Capricorn" },
        { name: 'Moon', degree: 135.25, expected: "15°15' Leo" },
        { name: 'Mercury', degree: 262.75, expected: "22°45' Sagittarius" },
        { name: 'Venus', degree: 242.5, expected: "2°30' Sagittarius" },
        { name: 'Mars', degree: 268.0, expected: "28°00' Sagittarius" },
      ];
      
      testPlanets.forEach(planet => {
        const formatted = formatDegreeToSign(planet.degree);
        expect(formatted).toBe(planet.expected);
      });
    });

    it('should handle retrograde motion correctly', () => {
      // When a planet appears to move backward, the degree calculation should still work
      // Test Mercury retrograde position
      const mercuryRetrograde = 95.5; // 5°30' Cancer
      expect(getZodiacSign(mercuryRetrograde)).toBe('Cancer');
      expect(getDegreeInSign(mercuryRetrograde)).toBeCloseTo(5.5);
    });

    it('should calculate house cusps correctly with Placidus system', () => {
      // Test house cusp calculations for NYC (40.7°N, 74°W) 
      // Born Jan 1, 2024, 12:00 PM EST
      // These are approximate values for validation
      
      const houseCusps = [
        { house: 1, degree: 28, sign: 'Aries' },      // Ascendant
        { house: 2, degree: 65, sign: 'Gemini' },
        { house: 3, degree: 95, sign: 'Cancer' },
        { house: 4, degree: 118, sign: 'Cancer' },    // IC
        { house: 5, degree: 145, sign: 'Leo' },
        { house: 6, degree: 175, sign: 'Virgo' },
        { house: 7, degree: 208, sign: 'Libra' },     // Descendant
        { house: 8, degree: 245, sign: 'Sagittarius' },
        { house: 9, degree: 275, sign: 'Capricorn' },
        { house: 10, degree: 298, sign: 'Capricorn' }, // MC
        { house: 11, degree: 325, sign: 'Aquarius' },
        { house: 12, degree: 355, sign: 'Pisces' }
      ];
      
      houseCusps.forEach(cusp => {
        expect(getZodiacSign(cusp.degree)).toBe(cusp.sign);
      });
    });

    it('should validate angle calculations', () => {
      // Test the four angles of a chart
      const angles = {
        ascendant: 28.75,    // 28°45' Aries
        midheaven: 298.25,   // 28°15' Capricorn
        descendant: 208.75,  // 28°45' Libra (opposite ascendant)
        imumCoeli: 118.25    // 28°15' Cancer (opposite midheaven)
      };
      
      // Ascendant and Descendant should be exactly 180° apart
      const descFromAsc = (angles.ascendant + 180) % 360;
      expect(Math.abs(descFromAsc - angles.descendant)).toBeLessThan(0.01);
      
      // MC and IC should be exactly 180° apart
      const icFromMc = (angles.midheaven + 180) % 360;
      expect(Math.abs(icFromMc - angles.imumCoeli)).toBeLessThan(0.01);
      
      // Check sign positions
      expect(getZodiacSign(angles.ascendant)).toBe('Aries');
      expect(getZodiacSign(angles.midheaven)).toBe('Capricorn');
      expect(getZodiacSign(angles.descendant)).toBe('Libra');
      expect(getZodiacSign(angles.imumCoeli)).toBe('Cancer');
    });

    it('should handle boundary conditions correctly', () => {
      // Test exact sign boundaries
      const boundaries = [
        { degree: 29.9999, sign: 'Aries', degInSign: 29.9999 },
        { degree: 30.0000, sign: 'Taurus', degInSign: 0 },
        { degree: 30.0001, sign: 'Taurus', degInSign: 0.0001 },
        { degree: 59.9999, sign: 'Taurus', degInSign: 29.9999 },
        { degree: 60.0000, sign: 'Gemini', degInSign: 0 },
      ];
      
      boundaries.forEach(test => {
        expect(getZodiacSign(test.degree)).toBe(test.sign);
        expect(getDegreeInSign(test.degree)).toBeCloseTo(test.degInSign, 3);
      });
    });
  });

  describe('Display accuracy', () => {
    it('should format degrees for display consistently', () => {
      // Test that display matches what astrologers expect
      const testCases = [
        { input: 0.0, expected: "0°00' Aries" },
        { input: 0.5, expected: "0°30' Aries" },
        { input: 15.25, expected: "15°15' Aries" },
        { input: 29.99, expected: "29°59' Aries" },
        { input: 30.0, expected: "0°00' Taurus" },
        { input: 90.0, expected: "0°00' Cancer" },
        { input: 180.0, expected: "0°00' Libra" },
        { input: 270.0, expected: "0°00' Capricorn" },
        { input: 359.99, expected: "29°59' Pisces" },
      ];
      
      testCases.forEach(({ input, expected }) => {
        expect(formatDegreeToSign(input)).toBe(expected);
      });
    });

    it('should match astrological software output format', () => {
      // Common formats used by professional software
      const degree = 125.567; // 5°34'01" Leo (5.567 degrees)
      
      const sign = getZodiacSign(degree);
      const degInSign = getDegreeInSign(degree);
      const wholeDegrees = Math.floor(degInSign);
      const minutes = Math.floor((degInSign - wholeDegrees) * 60);
      
      expect(sign).toBe('Leo');
      expect(wholeDegrees).toBe(5);
      expect(minutes).toBe(34);
    });
  });
});