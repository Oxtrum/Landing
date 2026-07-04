# Oxtrum Landing

Landing page for Oxtrum — Bolivian software studio.

## Stack

- Vite 6 + React 18
- CSS custom properties (design tokens)
- Murecho font (Google Fonts)
- No UI library — all components hand-rolled

## Dev

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/
npm run preview   # preview build locally
```

## Structure

```
src/
├── components/
│   ├── AmbientGlow.jsx
│   ├── BorderGlow.jsx      # Pointer-reactive border glow effect
│   ├── Button.jsx
│   ├── DeviceFrame.jsx     # Browser chrome wrapper
│   ├── GradientText.jsx    # Animated gradient clipped to text
│   ├── Horizon.jsx
│   ├── Icon.jsx            # Inline SVG icon set
│   ├── Input.jsx
│   ├── Logo.jsx            # SVG logo mark + wordmark
│   ├── ProcessStep.jsx
│   ├── Section.jsx
│   ├── SectionHead.jsx     # Eyebrow + title + sub heading
│   ├── ServiceCard.jsx     # Hover spotlight card
│   ├── SpotlightCard.jsx   # Cursor-following radial spotlight
│   ├── StatsBand.jsx
│   └── Tag.jsx
├── sections/
│   ├── Contact.jsx
│   ├── FeaturedProject.jsx # AtrevidaFit case study
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Nav.jsx
│   ├── Process.jsx
│   └── Services.jsx
├── App.jsx
├── index.css               # Design tokens + global styles
└── main.jsx
```

## Logo

`Logo.jsx` renders an inline SVG mark. To use the real PNG instead, drop `oxtrum_logo_transparent.png` into `public/` and update `Logo.jsx`:

```jsx
<img src="/oxtrum_logo_transparent.png" alt="Oxtrum" width={size} height={size} />
```

## Design tokens

All tokens live in `src/index.css` under `:root`. Key values:

| Token | Value |
|---|---|
| `--ox-black-navy` | `#05080F` |
| `--ox-teal` | `#1CC6C6` |
| `--ox-teal-bright` | `#4BE8E5` |
| `--font-sans` | Murecho, system-ui |
