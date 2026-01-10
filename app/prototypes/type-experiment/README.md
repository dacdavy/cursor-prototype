# Type Experiment

An interactive prototype exploring creative CSS typography treatments. Each word you type gets a random CSS style applied to it, creating a dynamic and visually diverse text display.

## Features

- **Live Text Input**: Type anything and watch each word transform with its own unique style
- **Random Style Assignment**: Each word automatically receives a different typography style
- **9 Typography Styles**:
  1. **3D Text** - Classic depth with multiple shadow layers
  2. **Neon Glow** - Flickering neon sign effect
  3. **Skeuomorphic** - Embossed, realistic appearance
  4. **Flat Design** - Clean, modern minimal style
  5. **Retro Wave** - 80s synthwave aesthetic with color layers
  6. **Glitch Effect** - Digital distortion animation
  7. **Gradient Pop** - Animated rainbow gradient
  8. **Engraved** - Carved stone effect
  9. **Glass Morphism** - Modern frosted glass appearance
- **Variable Font**: Uses Google's Roboto Flex for dynamic weight and optical sizing
- **Deterministic Randomization**: Same word in same position gets same style (consistent)
- **Multi-Word Layout**: Words wrap naturally and are displayed with comfortable spacing
- **Responsive Design**: Works on mobile and desktop

## How It Works

The prototype uses a deterministic hash function to assign styles to words. Each word's content and position are used to generate a consistent "random" style, meaning:
- The same word will get the same style each time
- Different words will likely get different styles
- Retyping creates a consistent, predictable experience

## Technology

- **Next.js 15** with React
- **CSS Modules** for scoped styling
- **Pure CSS** - No external animation or typography libraries
- **Variable Font** - Roboto Flex from Google Fonts
- **CSS Features Used**:
  - Text shadows and multiple shadow layers
  - CSS animations and keyframes
  - Gradient text with background-clip
  - Transforms and 3D perspective
  - Backdrop filters
  - CSS custom properties (via variable fonts)

## How to Use

1. Navigate to `/prototypes/type-experiment`
2. Type multiple words in the input field at the top
3. Watch as each word gets its own unique CSS style
4. See the list of available styles at the bottom
5. Try phrases like "Hello World Amazing Design" to see variety

## Example Phrases to Try

- "WELCOME TO THE FUTURE"
- "Design With Style"
- "Every Word Unique"
- "CSS Typography Magic"

## Educational Value

This prototype demonstrates:
- Advanced CSS text effects without JavaScript libraries
- Variable font implementation and font-variation-settings
- CSS animation techniques
- Combining multiple CSS properties for complex effects
- Performance-friendly visual effects using CSS transforms
- Responsive design principles
- React state management with useMemo for optimization
- Deterministic randomization algorithms

## CSS Techniques Explored

- **3D Transforms**: `perspective`, `rotateX`, `rotateY`
- **Multiple Text Shadows**: Layering for depth
- **Gradient Text**: Using `background-clip: text`
- **Animations**: Custom `@keyframes` for various effects
- **Filters**: `drop-shadow`, `blur`, `backdrop-filter`
- **Pseudo Elements**: `::before` and `::after` for layered effects
- **Variable Fonts**: Dynamic font properties via `font-variation-settings`
