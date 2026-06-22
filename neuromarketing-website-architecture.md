# Neuromarketing Agency Website — Full Architecture Brief
> For agent/developer handoff. Read top to bottom before writing a single line of code.

---

## 1. Project Vision

A premium neuromarketing agency website that *is* the product demo. The visitor's journey through the site mirrors what the agency does to consumer attention: it hijacks it, guides it, and releases it transformed. Every interaction decision is justified by that premise.

The 3D brain structure is not decoration. It is the central UI metaphor. The scroll is not navigation. It is a guided tour of the mind.

---

## 2. Tech Stack

```
Framework:        Next.js 14+ (App Router)
3D Engine:        @react-three/fiber (r3f) + @react-three/drei
Scroll Control:   @react-three/drei <ScrollControls> + useScroll()
Animation:        GSAP 3 + @gsap/react (for DOM/UI elements)
                  r3f useFrame() (for 3D interpolation)
Postprocessing:   @react-three/postprocessing (bloom, chromatic aberration)
Physics (light):  none — keep it GPU-light
Styling:          Tailwind CSS v3
Fonts:            next/font (Google Fonts) — Playfair Display, Inter, JetBrains Mono
Linting:          ESLint + Prettier
Performance dev:  @react-three/drei <Perf> (dev only)
Deployment:       Cloudflare Pages (static export or edge runtime)
```

### Install command
```bash
npx create-next-app@latest neuromarketing-web --ts --tailwind --eslint --app
cd neuromarketing-web
npm install three @react-three/fiber @react-three/drei @react-three/postprocessing gsap @gsap/react leva
```

---

## 3. Brand Identity

### Brand Direction
The agency brand lives at the intersection of neuroscience precision and emotional impact. It is not cold or clinical — it is *alive*. The visual language draws directly from what neurons actually look like under a microscope: teal-lit dendrite trees on dark backgrounds, electric signals firing across synaptic gaps. The brand should feel like you are looking at the real thing, not a metaphor for it.

**One rule that governs everything:** the site stays dark throughout. The light palette value (Lavender Mist) is a glass ingredient only — never a section background. Every section lives in the dark, making the teal and rose feel bioluminescent rather than decorative.

### Color Palette

These are the approved brand colors from the identity brief. All UI color decisions derive from this set.

```
--color-void:         #0D0D0D   // canvas + page background (deeper than Carbon Black)
--color-carbon:       #222222   // Carbon Black — UI panels, card backgrounds
--color-signal:       #64FED7   // Aquamarine — PRIMARY accent, neuron color, active states
--color-impulse:      #DE369D   // Electric Rose — SECONDARY accent, CTAs, electrical arcs
--color-teal-deep:    #70877F   // Deep Teal — muted borders, inactive states, separators
--color-mist:         #F5F0F6   // Lavender Mist — glass card tint ingredient ONLY
--color-text-primary: #F5F0F6   // same as mist — near-white body text
--color-text-muted:   #70877F   // same as deep teal — dimmed labels, microcopy
```

**Usage rules:**
- `--color-signal` (#64FED7): particle system, neuron nodes, active nav dots, hover states, underlines
- `--color-impulse` (#DE369D): electrical arc effects, CTA buttons, section boundary moments, the one thing that pulses
- `--color-teal-deep` (#70877F): borders on glass cards, inactive dots, muted annotations
- `--color-mist` (#F5F0F6): rgba(245,240,246,0.06) as glass card background tint — never at full opacity
- Background is always `--color-void` (#0D0D0D) or `--color-carbon` (#222222) — no light sections

**Tailwind config:**
```js
// tailwind.config.js — extend colors
colors: {
  void:    '#0D0D0D',
  carbon:  '#222222',
  signal:  '#64FED7',
  impulse: '#DE369D',
  'teal-deep': '#70877F',
  mist:    '#F5F0F6',
}
```

**CSS custom properties (globals.css):**
```css
:root {
  --color-void:         #0D0D0D;
  --color-carbon:       #222222;
  --color-signal:       #64FED7;
  --color-impulse:      #DE369D;
  --color-teal-deep:    #70877F;
  --color-mist:         #F5F0F6;
  --color-text-primary: #F5F0F6;
  --color-text-muted:   #70877F;
}
```

### Typography
```
Display:   "Playfair Display" — high-contrast serif, editorial weight.
           Seen in the brand mockup for hero headlines. Conveys authority
           and organic warmth against the dark technical background.
           Used for: H1, H2, section headlines only.

Body:      "Inter" — maximum legibility for paragraph content, form labels,
           card descriptions.

Mono:      "JetBrains Mono" — data labels, coordinates, micro-annotations,
           transition copy overlay, nav dot labels.
```

**Rationale on Playfair Display:** The brand mockup uses a large serif for the hero headline — this is a deliberate and correct choice. A serif on a dark technical background reads as confident and human, not generic. It creates the same tension as Electric Rose against Aquamarine: unexpected contrast that the eye cannot ignore. Space Grotesk (original proposal) is replaced by Playfair Display for display roles.

**Scale (Tailwind custom):**
```js
// tailwind.config.js
fontSize: {
  'display':  ['clamp(3rem, 8vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
  'headline': ['clamp(1.75rem, 4vw, 3.5rem)', { lineHeight: '1.1' }],
  'body':     ['1rem', { lineHeight: '1.7' }],
  'caption':  ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.08em' }],
}
// Note: display + headline use fontFamily: 'Playfair Display', serif
// body uses fontFamily: 'Inter', sans-serif
// caption + mono labels use fontFamily: 'JetBrains Mono', monospace
```

### The Signature Element
**Electrical signal arcs between neurons during scroll transitions.** As the camera moves between sections, Electric Rose (#DE369D) lightning-arc particles shoot between Aquamarine (#64FED7) node points in the 3D scene, synced to the micro-copy fade-in. The teal-to-rose color contrast on the arc is the visual moment that no other neuromarketing site has. This is the one element that should be unmistakably this site.

---

## 4. Project Structure

```
neuromarketing-web/
├── app/
│   ├── layout.tsx              # Root layout — fonts, metadata, cursor provider
│   ├── page.tsx                # Single-page app shell
│   └── globals.css             # CSS custom properties, scrollbar override
├── components/
│   ├── canvas/
│   │   ├── Scene.tsx           # R3F Canvas wrapper + postprocessing
│   │   ├── BrainParticles.tsx  # Main particle system (neuron cloud)
│   │   ├── NeuronNodes.tsx     # Fixed node spheres (soma bodies)
│   │   ├── ElectricalArcs.tsx  # Signal arc effect between nodes
│   │   ├── CameraRig.tsx       # Scroll-driven camera interpolation
│   │   └── LoadingBrain.tsx    # Intro assembly animation
│   ├── ui/
│   │   ├── CustomCursor.tsx    # Custom cursor with pulse trail
│   │   ├── TransitionCopy.tsx  # Mid-scroll micro-copy overlay
│   │   ├── GlassCard.tsx       # Reusable glassmorphism panel
│   │   ├── NavDots.tsx         # Section indicator dots (right edge)
│   │   └── Loader.tsx          # Loading screen orchestrator
│   └── sections/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Services.tsx
│       ├── Insights.tsx
│       └── Contact.tsx
├── hooks/
│   ├── useScrollSection.ts     # Derives current section from scroll offset
│   ├── useReducedMotion.ts     # Respects prefers-reduced-motion
│   └── useIsMobile.ts          # Triggers fallback render path
├── lib/
│   ├── cameraWaypoints.ts      # All camera positions + lookAt targets per section
│   ├── transitionCopy.ts       # Mid-transition copy strings per scroll boundary
│   └── particleConfig.ts       # Tunable particle counts, sizes, speeds
├── public/
│   └── fonts/                  # Self-hosted fallbacks if needed
└── types/
    └── three.d.ts              # Any custom r3f type extensions
```

---

## 5. The 3D Scene Architecture

### 5.1 Canvas Setup (`Scene.tsx`)
```tsx
// Full-screen, fixed position canvas sitting behind all DOM content
// pointer-events: none — interaction handled by DOM sections above
// postprocessing: Bloom (threshold 0.6, strength 1.2) + subtle ChromaticAberration

<Canvas
  style={{ position: 'fixed', inset: 0, zIndex: 0 }}
  gl={{ antialias: true, alpha: false }}
  dpr={[1, 1.5]}               // Cap at 1.5 for performance
  camera={{ fov: 60, near: 0.1, far: 200 }}
>
  <ScrollControls pages={5} damping={0.15}>
    <CameraRig />
    <BrainParticles />
    <NeuronNodes />
    <ElectricalArcs />
  </ScrollControls>
  <EffectComposer>
    <Bloom threshold={0.6} strength={1.2} radius={0.8} />
    <ChromaticAberration offset={[0.0005, 0.0005]} />
  </EffectComposer>
</Canvas>
```

### 5.2 Camera Waypoints (`cameraWaypoints.ts`)
```ts
// Each waypoint: { position: [x,y,z], target: [x,y,z], label: string }
export const WAYPOINTS = [
  {
    // HERO — wide establishing shot, full neural galaxy visible
    position: [0, 0, 18],
    target:   [0, 0, 0],
    label:    'hero'
  },
  {
    // ABOUT — camera dives into the soma cluster center
    position: [0, 1.5, 4],
    target:   [0, 0, 0],
    label:    'about'
  },
  {
    // SERVICES — lateral view, looking across the axon paths
    position: [8, 2, 2],
    target:   [0, 0, -2],
    label:    'services'
  },
  {
    // INSIGHTS — tilted, moving deeper, data-matrix feel
    position: [2, -3, -4],
    target:   [0, -1, -10],
    label:    'insights'
  },
  {
    // CONTACT — end of axon tunnel, intimate closeup
    position: [0, 0, -14],
    target:   [0, 0, -20],
    label:    'contact'
  },
]
```

### 5.3 Camera Rig (`CameraRig.tsx`)
```tsx
// Uses useScroll() offset (0–1) to lerp between waypoints
// Uses THREE.Vector3.lerpVectors() for smooth position
// Lerp factor: 0.06 (slow, cinematic) — tune with Leva in dev

useFrame(({ camera }) => {
  const scroll = scrollData.offset           // 0 → 1
  const sectionF = scroll * (WAYPOINTS.length - 1)
  const indexA = Math.floor(sectionF)
  const indexB = Math.min(indexA + 1, WAYPOINTS.length - 1)
  const t = sectionF - indexA               // 0 → 1 within segment

  // Eased t for cinematic feel
  const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t

  pos.lerpVectors(waypointA.position, waypointB.position, eased)
  tgt.lerpVectors(waypointA.target, waypointB.target, eased)

  camera.position.lerp(pos, 0.06)
  lookAtTarget.lerp(tgt, 0.06)
  camera.lookAt(lookAtTarget)
})
```

### 5.4 Brain Particles (`BrainParticles.tsx`)
```
Structure:
- ~8,000 particles total (reduce to ~3,000 on mobile)
- Distributed across two zones:
  a) Soma cluster: dense sphere of particles, radius ~3, center origin
  b) Axon tunnel: particles forming a tapered tunnel from z=0 to z=-18
- Each particle: tiny sphere (0.02 radius) or Points shader for performance
- Preferred: custom ShaderMaterial with:
    - vertexShader: animates position with sin(time + offset) for organic drift
    - fragmentShader: radial gradient disc, color from signal/impulse palette
    - uniforms: uTime, uScroll (for scroll-reactive pulsing)
- Colors: mix of --color-signal (violet) and --color-impulse (cyan), 
  randomly assigned per particle at init
```

### 5.5 Neuron Nodes (`NeuronNodes.tsx`)
```
- 12–16 larger glowing spheres (radius 0.15–0.4) scattered through the soma cluster
- Material: MeshStandardMaterial with emissive set to --color-signal, emissiveIntensity 2.0
- Surrounded by a second transparent sphere (scale 1.4) for the glow halo effect
- These are the "anchors" that ElectricalArcs connects between
- Slowly rotate on Y axis (useFrame, speed 0.001)
```

### 5.6 Electrical Arcs (`ElectricalArcs.tsx`)
```
Trigger: fires between two random NeuronNodes when scroll crosses 
         a section boundary (tracked via useScrollSection hook)

Implementation:
- Use THREE.CatmullRomCurve3 between two node positions with 
  a random midpoint offset (the arc's curve)
- Render as a <Line> (drei) or TubeGeometry with ~40 segments
- MeshBasicMaterial, color: --color-impulse (#DE369D)
- Lifecycle: appear instantly (opacity 1) → fade out over 800ms
- 2–4 arcs fire simultaneously per transition
- On the scroll boundary: store 'pending arcs' in a ref, 
  clear after animation completes
- Mobile: disabled (performance budget)
```

---

## 6. Loading Sequence (`LoadingBrain.tsx` + `Loader.tsx`)

**Target: complete in under 2.5s. If it runs over, skip it and go straight to scene.**

### Sequence:
```
0ms     — Black screen, single violet dot center screen
200ms   — Dot expands, begins emitting 8 particles outward (radial burst)
400ms   — Particles begin forming a rough sphere shape (brain silhouette)
800ms   — Particle count increases rapidly to ~200 visible particles
1200ms  — Sphere fully formed, pulses once
1400ms  — Screen-wipe: particles scatter outward toward edges, 
           simultaneously the main scene fades in underneath
1600ms  — Loading overlay opacity → 0, pointer-events removed
```

### Implementation:
- Separate, self-contained `<canvas>` element (not the main r3f scene)
- Pure Three.js (not r3f) for simplicity and speed — no React overhead
- `useEffect` on mount, `requestAnimationFrame` loop
- When animation completes: calls `onComplete()` prop → parent removes overlay
- Track load time: if `performance.now()` > 2500ms when assets ready, skip sequence

---

## 7. DOM Section Overlay System

All five sections are regular React components sitting in normal DOM flow, `position: relative`, `z-index: 10`, on top of the fixed canvas.

```tsx
// page.tsx (simplified)
<main>
  <Canvas /> {/* fixed, z-index: 0 */}
  <CustomCursor />
  <TransitionCopy />
  <NavDots />
  <Loader onComplete={() => setLoaded(true)} />
  
  <div className="sections-wrapper"> {/* ScrollControls manages this */}
    <Hero />
    <About />
    <Services />
    <Insights />
    <Contact />
  </div>
</main>
```

Each section: `height: 100vh`, `display: flex`, content in a `<GlassCard>` component.

### GlassCard
```css
background: rgba(34, 34, 34, 0.55);      /* --color-carbon at 55% */
             /* + rgba(245,240,246,0.04) mist tint layered on top */
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
border: 1px solid rgba(112, 135, 127, 0.3); /* --color-teal-deep at 30% */
border-radius: 16px;
/* Mobile: backdrop-filter disabled, background: rgba(34,34,34,0.94) */
```

---

## 8. Transition Micro-Copy (`TransitionCopy.tsx`)

Fires when scroll offset crosses each section midpoint (at ~0.1, 0.3, 0.5, 0.7, 0.9).

```ts
// transitionCopy.ts
export const TRANSITION_COPY = [
  { at: 0.12, text: "entering the decision layer" },
  { at: 0.32, text: "mapping sensory pathways" },
  { at: 0.52, text: "reading the signal beneath the noise" },
  { at: 0.72, text: "where memory becomes strategy" },
  { at: 0.90, text: "the synapse is open" },
]
```

Render: centered on screen, `position: fixed`, `z-index: 20`, `pointer-events: none`
- Font: JetBrains Mono, 0.85rem, letter-spacing 0.12em, color: --color-text-muted
- Animation: GSAP timeline — opacity 0→1 (0.3s) → hold 0.8s → opacity 1→0 (0.4s)
- Prefixed with a blinking cursor character: `▮ entering the decision layer`

---

## 9. Custom Cursor (`CustomCursor.tsx`)

```
- Replaces default cursor via CSS: cursor: none on body
- Two layers:
  a) Inner dot: 6px circle, color --color-signal (#64FED7), follows mouse with no lag
  b) Outer ring: 32px circle, color --color-impulse (#DE369D) at 40% opacity,
     follows with lerp (factor 0.12) — the lag creates the "pulse" feel
- On hover over interactive elements (links, buttons):
     inner dot scales to 2x, outer ring scales to 1.6x + opacity 80%
- On canvas hover: outer ring emits a faint radial gradient trail
  (last 8 positions stored in a ref, rendered as fading circles)
- Implementation: useEffect + mousemove listener + requestAnimationFrame
- Mobile: cursor component not rendered (useIsMobile guard)
```

---

## 10. Navigation

No traditional navbar. Instead:

**Right-edge section dots** (`NavDots.tsx`):
```
- 5 small circles, vertically centered on right edge
- Active section: circle fills with --color-signal (#64FED7), scales 1.4x
- Inactive: outline only, --color-teal-deep (#70877F)
- Click: programmatically scrolls to section
- Label: appears on hover as left-aligned tooltip (JetBrains Mono, caption size)
  e.g. "01 — Signal" "02 — Origin" "03 — Method" "04 — Evidence" "05 — Connect"
```

**Top-left wordmark** (always visible):
```
- Agency name in Space Grotesk, 1rem, color --color-text-primary
- Clicking scrolls back to top (hero section)
- No other nav links
```

---

## 11. Section Content Outline

### Hero
```
Eyebrow:   "Neuromarketing Intelligence"  [JetBrains Mono, caption, --color-signal #64FED7]
Headline:  "We read minds."               [Display scale, --color-text-primary]
           "Then write them."
Sub:       "Precision marketing grounded in neuroscience."
CTA:       "Begin the tour →"            [scrolls to About]
Position:  Left-aligned, vertical center, max-width 600px
```

### About
```
Eyebrow:   "02 — Origin"
Headline:  "The brain is not a black box."
Body:      2–3 sentences on the agency's methodology (predictive coding, 
           attention mapping, decision architecture)
Visual:    A small annotated diagram SVG (or simple r3f inset) 
           showing attention → signal → decision flow
```

### Services
```
Eyebrow:   "03 — Method"
Headline:  "What we measure."
Layout:    3-column card grid (collapses to 1 on mobile)
Cards:
  - "Attention Mapping" — eye tracking + EEG heatmaps
  - "Emotional Response" — biometric signal analysis
  - "Decision Architecture" — messaging and CTA optimization
Each card: icon (simple SVG), title, 2-line description
```

### Insights
```
Eyebrow:   "04 — Evidence"
Headline:  "Signals from the field."
Layout:    2–3 insight/case study teaser cards (horizontal layout)
Each:      Client vertical + headline finding + a key stat
Note:      Placeholder content acceptable for MVP; real cases swapped in later
```

### Contact
```
Eyebrow:   "05 — Connect"
Headline:  "Let's open the loop."
Body:      One line — "Tell us about your audience. We'll tell you what they're thinking."
Form:      Name, Company, Email, Message — minimal, no border-radius on inputs
           Inputs use: border-bottom only (1px --color-membrane), 
           transparent background, label floats on focus
CTA:       "Send Signal"
Below:     Email address in JetBrains Mono
```

---

## 12. Performance Strategy

| Concern | Solution |
|---|---|
| Particle count | 8k desktop / 3k mobile / 0 (CSS fallback) on low-end |
| Bloom postprocessing | Disabled on mobile |
| backdrop-filter | Disabled on mobile, solid fallback |
| Electrical arcs | Disabled on mobile |
| Canvas DPR | Capped at 1.5 |
| Loading sequence | Skipped if assets take >2.5s |
| Reduced motion | `useReducedMotion` disables all animation, static scene only |
| Font loading | `next/font` with `display: swap` |
| Image assets | None in MVP — all visuals are generative/3D |

**Mobile fallback strategy:**
- `useIsMobile()` hook (breakpoint: 768px, also checks `navigator.hardwareConcurrency < 4`)
- On mobile: Canvas still renders but with particle-only scene (no arcs, no bloom)
- GlassCard uses solid dark background instead of backdrop-filter
- Scroll behavior: standard scroll, no snap (iOS snap performance is unreliable)

---

## 13. Leva Dev Controls (remove before deploy)

```tsx
// Mount <Leva /> in layout.tsx in dev only
// Expose:
const { bloomStrength, particleCount, lerpFactor, arcDuration } = useControls({
  bloomStrength:  { value: 1.2, min: 0, max: 3 },
  particleCount:  { value: 8000, min: 1000, max: 20000, step: 500 },
  lerpFactor:     { value: 0.06, min: 0.01, max: 0.2 },
  arcDuration:    { value: 800, min: 200, max: 2000 },
})
```

---

## 14. Environment & Config

```bash
# .env.local (nothing sensitive in MVP — placeholder for later)
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

```js
// next.config.js
const nextConfig = {
  output: 'export',          // Static export for Cloudflare Pages
  images: { unoptimized: true },
  transpilePackages: ['three'],
}
```

```
# Cloudflare Pages build settings
Build command:    npm run build
Output directory: out
Node version:     20
```

---

## 15. Build Order for Agent

Follow this sequence strictly. Each step should be completable and testable before moving to the next.

```
Step 1  — Init Next.js + install all deps + configure Tailwind tokens + fonts
Step 2  — Create Scene.tsx with static camera, single PointLight, axes helper visible
Step 3  — BrainParticles.tsx: particle geometry only, no shader, solid color first
Step 4  — CameraRig.tsx: ScrollControls working, camera moves on scroll (console.log offset)
Step 5  — Camera waypoints wired: confirm camera reaches all 5 positions
Step 6  — Shader on particles: drift animation, color gradient
Step 7  — NeuronNodes.tsx: glowing sphere nodes placed correctly
Step 8  — ElectricalArcs.tsx: single arc fires on demand (test with button first)
Step 9  — Wire arcs to scroll section boundaries
Step 10 — Postprocessing: Bloom + ChromaticAberration added
Step 11 — DOM sections: all 5 sections as plain divs with placeholder text
Step 12 — GlassCard component + Tailwind styling applied to sections
Step 13 — TransitionCopy component + GSAP animations
Step 14 — CustomCursor component
Step 15 — NavDots component
Step 16 — LoadingBrain sequence (last, isolated, skip if over time budget)
Step 17 — Mobile detection + fallback paths
Step 18 — Performance audit with <Perf>, tune particle count and DPR
Step 19 — Remove Leva + Perf + console.logs, production build, Cloudflare deploy
```

---

## 16. Key Packages — Version Pins

```json
{
  "three": "^0.165.0",
  "@react-three/fiber": "^8.16.0",
  "@react-three/drei": "^9.105.0",
  "@react-three/postprocessing": "^2.16.0",
  "gsap": "^3.12.5",
  "@gsap/react": "^2.1.1",
  "leva": "^0.9.35"
}
```

> Pin these. Three.js minor versions are notorious for breaking r3f compatibility.

---

*End of architecture brief. Hand this document to your agent and tell it to start at Step 1.*
