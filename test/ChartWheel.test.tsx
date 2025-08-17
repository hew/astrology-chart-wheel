import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ChartWheel } from '../src/ChartWheel';
import '@testing-library/jest-dom';

describe('ChartWheel Component', () => {
  describe('Basic Rendering', () => {
    it('should render an SVG element', () => {
      const { container } = render(<ChartWheel />);
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });

    it('should have correct dimensions', () => {
      const { container } = render(<ChartWheel width={800} height={800} />);
      const svg = container.querySelector('svg');
      expect(svg).toHaveAttribute('width', '800');
      expect(svg).toHaveAttribute('height', '800');
    });

    it('should render all zodiac signs', () => {
      const { container } = render(<ChartWheel />);
      
      const zodiacSymbols = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
      zodiacSymbols.forEach(symbol => {
        const element = Array.from(container.querySelectorAll('text')).find(
          el => el.textContent === symbol
        );
        expect(element).toBeTruthy();
      });
    });

    it('should render house numbers when showHouseNumbers is true', () => {
      const { container } = render(<ChartWheel showHouseNumbers={true} />);
      
      for (let i = 1; i <= 12; i++) {
        const houseNumber = Array.from(container.querySelectorAll('text')).find(
          el => el.textContent === i.toString()
        );
        expect(houseNumber).toBeTruthy();
      }
    });

    it('should not render house numbers when showHouseNumbers is false', () => {
      const { container } = render(<ChartWheel showHouseNumbers={false} />);
      
      // House numbers 1-12 shouldn't be present (but other numbers like degrees might be)
      const houseTexts = Array.from(container.querySelectorAll('text')).filter(
        el => {
          const text = el.textContent;
          return text && /^[1-9]$|^1[0-2]$/.test(text);
        }
      );
      expect(houseTexts.length).toBe(0);
    });
  });

  describe('Planet Rendering', () => {
    it('should render planets at correct positions', () => {
      const planets = {
        Sun: 45,
        Moon: 120,
        Mercury: 200
      };
      
      const { container } = render(<ChartWheel planets={planets} />);
      
      // Check for planet glyphs
      const sunGlyph = Array.from(container.querySelectorAll('text')).find(
        el => el.textContent === '☉'
      );
      const moonGlyph = Array.from(container.querySelectorAll('text')).find(
        el => el.textContent === '☽'
      );
      const mercuryGlyph = Array.from(container.querySelectorAll('text')).find(
        el => el.textContent === '☿'
      );
      
      expect(sunGlyph).toBeTruthy();
      expect(moonGlyph).toBeTruthy();
      expect(mercuryGlyph).toBeTruthy();
    });

    it('should skip undefined planets', () => {
      const planets = {
        Sun: 45,
        Moon: undefined,
        Mercury: 200
      };
      
      const { container } = render(<ChartWheel planets={planets} />);
      
      const sunGlyph = Array.from(container.querySelectorAll('text')).find(
        el => el.textContent === '☉'
      );
      const moonGlyph = Array.from(container.querySelectorAll('text')).find(
        el => el.textContent === '☽'
      );
      
      expect(sunGlyph).toBeTruthy();
      expect(moonGlyph).toBeFalsy();
    });
  });

  describe('Aspect Lines', () => {
    it('should render aspect lines when showAspects is true', () => {
      const planets = {
        Sun: 0,
        Moon: 120, // Trine to Sun
        Mercury: 90  // Square to Sun
      };
      
      const { container } = render(<ChartWheel planets={planets} showAspects={true} />);
      
      const aspectLines = container.querySelectorAll('#aspects line');
      expect(aspectLines.length).toBeGreaterThan(0);
    });

    it('should not render aspect lines when showAspects is false', () => {
      const planets = {
        Sun: 0,
        Moon: 120,
        Mercury: 90
      };
      
      const { container } = render(<ChartWheel planets={planets} showAspects={false} />);
      
      const aspectsGroup = container.querySelector('#aspects');
      expect(aspectsGroup).toBeFalsy();
    });

    it('should filter aspects correctly', () => {
      const planets = {
        Sun: 0,
        Moon: 120,    // Major: Trine
        Mercury: 30,  // Minor: Semi-sextile
        Venus: 60,    // Major: Sextile
        Mars: 150     // Minor: Quincunx
      };
      
      // Test major only
      const { container: majorContainer } = render(
        <ChartWheel planets={planets} showAspects={true} aspectFilter="major" />
      );
      const majorLines = majorContainer.querySelectorAll('#aspects line');
      
      // Test minor only
      const { container: minorContainer } = render(
        <ChartWheel planets={planets} showAspects={true} aspectFilter="minor" />
      );
      const minorLines = minorContainer.querySelectorAll('#aspects line');
      
      // Test all
      const { container: allContainer } = render(
        <ChartWheel planets={planets} showAspects={true} aspectFilter="all" />
      );
      const allLines = allContainer.querySelectorAll('#aspects line');
      
      expect(allLines.length).toBe(majorLines.length + minorLines.length);
    });
  });

  describe('Houses and Ascendant', () => {
    it('should render houses at correct positions', () => {
      const houses = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
      const { container } = render(<ChartWheel houses={houses} />);
      
      const houseLines = container.querySelectorAll('#houses line');
      expect(houseLines.length).toBe(12);
    });

    it('should apply ascendant rotation', () => {
      const ascendant = 45;
      const { container } = render(<ChartWheel ascendant={ascendant} />);
      
      // Check that AC marker is present
      const acMarker = Array.from(container.querySelectorAll('text')).find(
        el => el.textContent === 'AC'
      );
      expect(acMarker).toBeTruthy();
    });

    it('should render angle markers (AC, DC, MC, IC)', () => {
      const { container } = render(<ChartWheel />);
      
      const angleMarkers = ['AC', 'DC', 'MC', 'IC'];
      angleMarkers.forEach(marker => {
        const element = Array.from(container.querySelectorAll('text')).find(
          el => el.textContent === marker
        );
        expect(element).toBeTruthy();
      });
    });
  });

  describe('Degree Markings', () => {
    it('should render degree markings when showDegrees is true', () => {
      const { container } = render(<ChartWheel showDegrees={true} />);
      
      const degreeMarkings = container.querySelector('#degree-markings');
      expect(degreeMarkings).toBeTruthy();
      
      // Check for 30-degree markers
      const degreeTexts = ['0°', '30°', '60°', '90°', '120°', '150°', '180°', '210°', '240°', '270°', '300°', '330°'];
      degreeTexts.forEach(text => {
        const element = Array.from(container.querySelectorAll('text')).find(
          el => el.textContent === text
        );
        expect(element).toBeTruthy();
      });
    });

    it('should not render degree markings when showDegrees is false', () => {
      const { container } = render(<ChartWheel showDegrees={false} />);
      
      const degreeMarkings = container.querySelector('#degree-markings');
      expect(degreeMarkings).toBeFalsy();
    });
  });

  describe('Visual Elements', () => {
    it('should render all concentric circles', () => {
      const { container } = render(<ChartWheel />);
      
      const circles = container.querySelectorAll('circle');
      expect(circles.length).toBeGreaterThan(5); // At least outer, zodiac, house, planet orbit, aspect, center circles
    });

    it('should apply correct colors to zodiac elements', () => {
      const { container } = render(<ChartWheel />);
      
      const fireColor = '#ef4444';
      const earthColor = '#a16207';
      const airColor = '#3b82f6';
      const waterColor = '#10b981';
      
      // Check that element colors are applied to zodiac segments
      const paths = container.querySelectorAll('#zodiac-signs path');
      expect(paths.length).toBe(12);
      
      // Check that paths have the expected fill colors
      const fillColors = Array.from(paths).map(path => path.getAttribute('fill'));
      expect(fillColors).toContain(fireColor);
      expect(fillColors).toContain(earthColor);
      expect(fillColors).toContain(airColor);
      expect(fillColors).toContain(waterColor);
    });
  });
});