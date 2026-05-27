# Ezdes — AI Creative Director & Prompt Compiler

**Ezdes** is a premium, design-tool-inspired SaaS visual wizard and prompt compiler. It bridges the gap between vague product ideas and elite, production-grade frontend outputs from AI coding engines like Cursor, Claude, v0, Lovable, or any LLM-based webpage generator.

Most developers and designers get generic, template-looking UI outputs from AI tools because their initial prompt descriptions are too brief. **Ezdes** extracts your precise layout parameters, typography scales, spacing density, HSL colors, materials, hovers, and motion easing profiles through an elegant visual wizard, and compiles them in real-time into a dense, highly technical **Master Blueprint Prompt** ready for copy-pasting.

---

## 🎨 Design Philosophy & Aesthetic
- **Premium SaaS Style**: Dark graphite canvas (`#030303`), near-black surfaces (`#0a0a0b`), and subtle neutral borders.
- **Accented in Offwhite**: A sophisticated layout accented using a luxury offwhite brand accent (`#f3f3f5`) and micro-radial spotlight effects.
- **Analog Organic Depth**: Subtle analog noise textures, backdrop blurred glassmorphism cells, and dynamic progress bar steps.
- **Responsive Systems**: Smooth Framer Motion transitions matching standard device viewports.

---

## ⚙️ How it Works
The application orchestrates a single fluid, highly responsive flow:

```mermaid
graph LR
  Landing[Landing Page] --> Wizard[Create Wizard]
  Wizard --> Review[Review Choice System]
  Review --> Compile[Real-time Compile Engine]
  Compile --> Result[Technical Prompt Panel]
  Result --> Clipboard[One-click Clipboard Copy]
```

### The 6-Step Visual Wizard:
1. **Project Basics**: Capture Name, Industry, Target Audience, Core Offer, and Tone (Premium, Playful, Technical, Luxury, Brutalist).
2. **Global Design System**: Define Theme Canvas (Dark/Light), Color Mood (Cinematic Glow, Stark Editorial, etc.), Fonts, Radius, and Density.
3. **Hero Section Blueprint**: Select Viewport Compositions (Center, Split, Bottom), Backdrops (WebGL, Mesh, Noise), Headlines, and reveals.
4. **Bento / Features Grid**: Build grid geometry (Asymmetric, Matrix, Flow), glass/cinematic materials, spotlight tilts, and entrances.
5. **Output & Motion**: Establish animation libraries (Framer Motion, GSAP), details strictness, and spring bezier personality profiles.
6. **Review Summary**: Inspect unified configuration summary cards before triggering real-time compilation.

---

## 🛠️ Technology Stack
- **Framework**: Next.js App Router (React 19, Client-Server splits)
- **Styling**: Tailwind CSS v4 (CSS-first variables & custom @theme setups)
- **State Management**: Zustand (modular, type-safe client store)
- **Animations**: Framer Motion (for steps, active cards, and fades)
- **Icons**: Lucide React
- **Language**: TypeScript

---

## 🚀 Commands to Run & Deploy

Ezdes is fully self-contained. There is **no authentication, no database overhead, and no external AI API cost dependencies**. 

### 1. Installation
Clone the workspace and install standard dependencies:
```bash
npm install
```

### 2. Run the Development Server
Spin up the local development server (supports Turbopack):
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) inside your web browser to explore the dashboard.

### 3. Production Compilation
Verify code integrity, TypeScript syntax, and compile static layouts:
```bash
npm run build
```

### 4. Start Production Server
Launch the compiled production bundle locally:
```bash
npm run start
```
