# Astrology Chart Wheel 🔮

A beautiful, interactive SVG-based astrological chart wheel component for React applications. Renders Western tropical astrology charts with planets, houses, aspects, and zodiac signs.

![Chart Example](https://via.placeholder.com/600x400?text=Astrology+Chart+Wheel)

## Features

- 🎨 **Beautiful Visualization** - Clean, professional chart rendering
- 🪐 **Complete Planet Set** - Sun through Pluto, including North Node
- ♈ **Zodiac Signs** - All 12 signs with traditional element colors
- 🏠 **House Systems** - Supports Placidus, Koch, Equal, and more
- ✨ **Aspect Lines** - Major and minor aspects with orb calculations
- 🎯 **Interactive** - Hover tooltips showing degrees and interpretations
- 📐 **Angles** - Clear AC/DC/MC/IC markers
- 📱 **Responsive** - Scales perfectly on any device
- 🎛️ **Customizable** - Colors, sizes, and display options

## Installation

```bash
npm install astrology-chart-wheel
# or
yarn add astrology-chart-wheel
```

## Quick Start

```tsx
import { ChartWheel } from 'astrology-chart-wheel';

function MyChart() {
  const birthChart = {
    planets: {
      Sun: 120.5,      // 0°30' Leo
      Moon: 45.2,      // 15°12' Taurus
      Mercury: 135.8,  // 15°48' Leo
      // ... more planets
    },
    houses: [0, 28, 56, 86, 118, 151, 180, 208, 236, 266, 298, 331],
    ascendant: 0  // 0° Aries rising
  };

  return (
    <ChartWheel
      {...birthChart}
      width={600}
      height={600}
      showAspects={true}
    />
  );
}
```

## API Reference

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `width` | number | 600 | Chart width in pixels |
| `height` | number | 600 | Chart height in pixels |
| `planets` | PlanetData | required | Planet positions in degrees (0-360) |
| `houses` | number[] | Equal houses | Array of 12 house cusp degrees |
| `ascendant` | number | 0 | Ascendant degree for rotation |
| `showDegrees` | boolean | true | Display degree markings |
| `showHouseNumbers` | boolean | true | Display house numbers |
| `showAspects` | boolean | true | Draw aspect lines |
| `aspectFilter` | string | 'major' | 'all', 'major', 'minor', or 'none' |
| `colorScheme` | string | 'traditional' | Color theme for the chart |

### Planet Input Format

```typescript
interface PlanetData {
  Sun: number;        // 0-360 degrees
  Moon: number;
  Mercury: number;
  Venus: number;
  Mars: number;
  Jupiter: number;
  Saturn: number;
  Uranus?: number;    // Optional outer planets
  Neptune?: number;
  Pluto?: number;
  NorthNode?: number; // Optional points
  SouthNode?: number;
  Chiron?: number;
}
```

## Aspects

The component automatically calculates and displays aspects between planets:

**Major Aspects** (shown by default):
- 🔴 Conjunction (0°) - Red
- 🔵 Opposition (180°) - Blue  
- 🟢 Trine (120°) - Green
- 🟠 Square (90°) - Orange
- 🟣 Sextile (60°) - Purple

**Minor Aspects** (optional):
- Quincunx (150°)
- Semi-square (45°)
- Sesquiquadrate (135°)
- Semi-sextile (30°)

## Contributing 🤝

We love contributions! This component is actively maintained and we welcome:

- 🐛 **Bug reports** - Found something broken? Let us know!
- ✨ **Feature requests** - Have an idea? Open an issue!
- 🔧 **Pull requests** - Want to add something? Go for it!
- 📚 **Documentation** - Help us improve these docs!
- 🎨 **Design improvements** - Make it more beautiful!

### How to Contribute

1. **Fork the repository**
2. **Create your feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR-USERNAME/astrology-chart-wheel.git
cd astrology-chart-wheel

# Install dependencies
npm install

# Run development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

### Areas We'd Love Help With

- 🌍 **Internationalization** - Add support for different languages
- 🎨 **Themes** - Create new color schemes (dark mode, high contrast, etc.)
- 📊 **House Systems** - Add more house calculation methods
- 🪐 **Asteroids** - Support for Ceres, Vesta, Juno, etc.
- 📱 **Mobile Optimizations** - Better touch interactions
- ♿ **Accessibility** - Screen reader support, keyboard navigation
- 🧪 **Testing** - Add more test coverage
- 📖 **Examples** - Create more usage examples

### Code Style

- TypeScript for type safety
- React functional components with hooks
- SVG for crisp, scalable graphics
- Clean, commented code
- Follow existing patterns in the codebase

## Examples

### Basic Birth Chart
```tsx
<ChartWheel planets={planetPositions} houses={houseCusps} />
```

### Transit Chart Overlay
```tsx
<ChartWheel 
  planets={natalPlanets}
  transits={currentPlanets}
  showTransitRing={true}
/>
```

### Synastry Comparison
```tsx
<ChartWheel 
  innerPlanets={person1Planets}
  outerPlanets={person2Planets}
  comparisonMode="synastry"
/>
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT - Use this freely in your projects!

## Support

- 🐛 [Report bugs](https://github.com/hew/astrology-chart-wheel/issues)
- 💬 [Ask questions](https://github.com/hew/astrology-chart-wheel/discussions)
- ⭐ [Star the repo](https://github.com/hew/astrology-chart-wheel) if you like it!

## Credits

Built with love for the astrological community. Special thanks to all contributors!

---

**Made with ✨ by astrology enthusiasts, for astrology enthusiasts**