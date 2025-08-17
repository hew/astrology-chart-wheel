# Contributing to Astrology Chart Wheel

First off, thank you for considering contributing! 🌟 This project is built by the community, for the community.

## Code of Conduct

Be kind, respectful, and inclusive. We're all here to make astrology software better together.

## How Can I Contribute?

### 🐛 Reporting Bugs

Found a bug? Help us fix it!

1. **Check existing issues** - Someone might have already reported it
2. **Create a new issue** with:
   - Clear title describing the problem
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots if applicable
   - Browser/OS information

Example:
```
Title: Aspect lines not showing for conjunctions

Steps:
1. Create chart with Sun at 120° and Moon at 121°
2. Enable aspect display
3. Conjunction line doesn't appear

Expected: Red line between Sun and Moon
Actual: No line shown
Browser: Chrome 120, macOS 14
```

### ✨ Suggesting Features

Have an idea? We'd love to hear it!

1. **Check existing issues** for similar suggestions
2. **Open a discussion** or issue describing:
   - The problem it solves
   - How it would work
   - Mock-ups or examples if possible

### 🔧 Pull Requests

Ready to code? Awesome!

#### First Time Setup

1. Fork the repository
2. Clone your fork:
```bash
git clone https://github.com/YOUR-USERNAME/astrology-chart-wheel.git
cd astrology-chart-wheel
npm install
```

3. Create a branch:
```bash
git checkout -b feature/your-feature-name
```

#### Making Changes

1. **Write clean code**
   - Follow existing patterns
   - Add comments for complex logic
   - Use TypeScript types

2. **Test your changes**
   - Run existing tests: `npm test`
   - Add tests for new features
   - Test in different browsers

3. **Update documentation**
   - Update README if needed
   - Add JSDoc comments
   - Include examples

#### Submitting

1. Commit with clear messages:
```bash
git commit -m "Add planet tooltip on hover"
```

2. Push to your fork:
```bash
git push origin feature/your-feature-name
```

3. Open a Pull Request with:
   - Clear description of changes
   - Screenshots/GIFs if visual
   - Link to related issue

### 📚 Improving Documentation

Documentation is crucial! You can help by:
- Fixing typos
- Adding examples
- Clarifying confusing sections
- Translating to other languages

## Development Guidelines

### Project Structure

```
astrology-chart-wheel/
├── src/
│   ├── components/     # React components
│   │   ├── ChartWheel.tsx
│   │   ├── Planets.tsx
│   │   ├── Houses.tsx
│   │   └── Aspects.tsx
│   ├── utils/          # Helper functions
│   │   ├── calculations.ts
│   │   └── astronomy.ts
│   └── types/          # TypeScript definitions
├── tests/              # Test files
├── examples/           # Usage examples
└── docs/              # Documentation
```

### Code Style

**TypeScript/React:**
```tsx
// Use functional components
export const PlanetGlyph: React.FC<PlanetGlyphProps> = ({ 
  planet, 
  position,
  size = 20 
}) => {
  // Clear, descriptive variable names
  const zodiacSign = getZodiacSign(position);
  
  // Return clean JSX
  return (
    <g transform={`translate(${x}, ${y})`}>
      <text className="planet-glyph">
        {PLANET_SYMBOLS[planet]}
      </text>
    </g>
  );
};
```

**SVG Best Practices:**
```tsx
// Use semantic grouping
<g className="chart-houses">
  {houses.map((house, i) => (
    <g key={i} className={`house house-${i + 1}`}>
      {/* House content */}
    </g>
  ))}
</g>
```

### Testing

Write tests for:
- Calculation functions
- Component rendering
- User interactions
- Edge cases

Example:
```typescript
describe('AspectCalculator', () => {
  it('should detect conjunction within orb', () => {
    const aspect = calculateAspect(120, 123, 3);
    expect(aspect.type).toBe('conjunction');
    expect(aspect.orb).toBe(3);
  });
});
```

## Priority Areas

We especially need help with:

### High Priority
- 🌍 **i18n** - Internationalization support
- ♿ **Accessibility** - Screen reader support
- 🎨 **Dark mode** - Night-friendly theme
- 📱 **Mobile UX** - Better touch interactions

### Medium Priority
- 🪐 **Asteroids** - Chiron, Ceres, etc.
- 📊 **More house systems** - Whole Sign, Regiomontanus
- 🎯 **Aspect patterns** - Grand Trine, T-Square detection
- 📈 **Progressions** - Secondary progressions overlay

### Nice to Have
- 🎬 **Animations** - Smooth transitions
- 🖨️ **Print styles** - Clean printing
- 📦 **Vanilla JS version** - Non-React variant
- 🔌 **Plugin system** - Extensibility

## Questions?

- 💬 [Start a discussion](https://github.com/hew/astrology-chart-wheel/discussions)
- 📧 Open an issue
- 🌟 Check existing PRs for examples

## Recognition

Contributors are recognized in:
- README.md credits section
- GitHub contributors page
- Release notes

## License Note

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for making astrology software better! 🔮✨