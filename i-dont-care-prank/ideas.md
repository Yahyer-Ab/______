# I Don't Care – Prank Quiz: Design Brainstorm

Reference: viral reel by maarie.creates — an interactive troll website you send instead of replying to a long text you don't care about. The flow is a guided "quiz" that mocks the reader step by step (dodging buttons, snap-back slider, confetti finale).

## Three Stylistic Approaches

### 1. Bubblegum Sass
Y2K bubblegum pink meets sassy girl-boss energy. Big rounded shapes, sticker-like elements, playful chaos that screams "💅".
Probability: 0.07

### 2. Brutalist Meme
Raw brutalist web design — harsh black borders, system-clash typography, aggressive marquee text. The ugliness IS the insult.
Probability: 0.03

### 3. Dreamy Passive-Aggressive Pastel
Soft lavender/cream gradients, elegant serif type, spa-website calmness — comically at odds with the savage copy. The politeness makes the roast hit harder.
Probability: 0.02

## CHOSEN: Bubblegum Sass (expanded)

- **Design Movement**: Y2K revival / "bimbocore" web aesthetic — glossy candy UI, sticker culture, early-2000s flip-phone glam filtered through modern motion design.
- **Core Principles**:
  1. Maximal sass, minimal friction — one big message per screen, giant tappable elements.
  2. Everything bounces — spring physics on every entrance and interaction.
  3. Glossy candy depth — soft drop shadows, subtle inner highlights, pill shapes.
  4. The site itself is the punchline — troll mechanics (dodging button, rigged slider) are the star.
- **Color Philosophy**: Hot bubblegum pink (#FF4D9D-ish) as the signature — loud, unapologetic, femme-coded sass. Supported by cream/blush background (soft, innocent contrast that makes the savage copy funnier), deep plum text for warmth instead of harsh black, and a pop of lime/yellow for the "DING DING DING" win moments.
- **Layout Paradigm**: Full-viewport single-card stage, like Instagram story frames. Content anchored slightly above center with oversized emoji/sticker art floating around asymmetrically. Progress dots at top like a story bar. No traditional nav.
- **Signature Elements**:
  1. Floating sticker emojis (💅 🙄 💀) with slow bob/rotate animation scattered off-grid.
  2. Chunky pill buttons with hard candy shadow (offset solid shadow, not blur).
  3. Sparkle/starburst accents that ping in on transitions.
- **Interaction Philosophy**: The UI actively disobeys the visitor — buttons dodge, sliders snap back, haptics buzz on dodge. Every troll moment is choreographed to feel intentional and smug.
- **Animation**: Framer Motion springs (stiffness ~500, damping ~25) for screen transitions (slide+scale in). Dodging button uses instant spring teleport. Slider snap-back uses heavy spring. Confetti burst + emoji rain on final screen. All under 300ms except celebration moments.
- **Typography System**: Display: "Fredoka" (chubby, rounded, sassy) for the big roast lines. Body/buttons: "Nunito" bold for readability with rounded warmth. Huge type scale — headline ~clamp(2rem, 8vw, 4rem).
- **Brand Essence**: "The reply they deserve." A shareable troll page for anyone who got a text too long to care about. Personality: sassy, smug, playful.
- **Brand Voice**: Short, savage, deadpan. Examples: "Do you really think I'm reading all of that?" / "THANK GOD 💅". Never polite filler.
- **Wordmark & Logo**: A glossy pink nail-polish "💅"-inspired hand mark in a starburst badge; wordmark "idc." in chubby lowercase Fredoka with a sparkle over the period.
- **Signature Brand Color**: Bubblegum hot pink #FF4D9D.
