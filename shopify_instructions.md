# Shopify Integration: Premium P365 Storefront with Interactive Slider

This guide explains how to add the newly developed, premium dark-mode storefront layout (with the draggable split-comparison slider and product preview thumbnails) into your live Shopify store.

---

## 🛠️ Step-by-Step Shopify Setup

### Step 1: Upload Assets to Shopify
1. Go to your **Shopify Admin** panel.
2. Navigate to **Content** > **Files**.
3. Upload the following files from your local assets folder:
   - `chameleon-golf.png` (transparent mascot)
   - `extracted_img_p14_1.jpeg` (green polo thumbnail)
   - `extracted_img_p28_1.jpeg` (blue polo thumbnail)
   - `extracted_img_p26_1.jpeg` (grey polo thumbnail)
   - `extracted_img_p22_1.jpeg` (beige polo thumbnail)
   - `extracted_img_p13_1.jpeg` (white polo thumbnail)
   - `extracted_img_p43_1.jpeg` (wine red polo thumbnail)
4. Copy the URLs of these files. You will need to replace the placeholders in the Liquid code.

---

### Step 2: Add Custom Liquid Section in Online Store Editor
1. Under **Online Store** > **Themes**, click the **Customize** button on your active theme.
2. Click **Add section** in the sidebar of your **Home page** layout, and choose **Custom Liquid**.
3. Paste the unified block below into the section's code area.
4. Replace the **Image URLs**:
   - Replace `CHAMELEON_IMAGE_URL` (in two places: background and foreground image tags) with your uploaded `chameleon-golf.png` URL.
   - Replace `POLO_GREEN_URL`, `POLO_BLUE_URL`, `POLO_GREY_URL`, `POLO_BEIGE_URL`, `POLO_WHITE_URL`, and `POLO_RED_URL` with their respective thumbnail URLs from Step 1.
5. Click **Save** in the top right.

---

## 📋 Copy-Paste Custom Liquid Snippet

Paste this self-contained block directly into your Shopify Custom Liquid section. It includes the image comparison slider and variant cards with product preview images:

```html
<!-- Load CDN Libraries (GSAP, ScrollTrigger, Lenis) -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.19/bundled/lenis.min.js"></script>

<!-- Ambient background noise overlay & cursor glow -->
<div id="sf-noise-overlay"></div>
<div id="sf-cursor-glow"></div>
<canvas id="sf-bg-particle-canvas"></canvas>

<!-- Hero Section -->
<div class="sf-hero-section">
  <div class="sf-hero-grid">
    
    <!-- Left Column -->
    <div class="sf-hero-left">
      <div class="sf-vertical-indicators">
        <span class="sf-indicator sf-active" data-index="1">01</span>
        <span class="sf-indicator" data-index="2">02</span>
        <span class="sf-indicator" data-index="3">03</span>
        <span class="sf-indicator" data-index="4">04</span>
        <span class="sf-indicator" data-index="5">05</span>
        <span class="sf-indicator" data-index="6">06</span>
      </div>
      
      <div class="sf-hero-text-content">
        <div class="sf-tag-line">THE CHAMELEON POLO</div>
        <h1 class="sf-hero-title">
          P365<br>
          <span class="sf-title-sub">One Polo.</span><br>
          <span class="sf-highlight-italic">Every Shade of You.</span>
        </h1>
        <p class="sf-hero-description">
          Like the chameleon, the P365 adapts to every moment, every mood, every you. Crafted to belong, designed to stand apart.
        </p>
        <div class="sf-hero-cta-buttons">
          <a href="#sf-environments" class="sf-btn-primary-outline">
            <span>EXPLORE COLLECTION</span>
            <span class="sf-arrow">&rarr;</span>
          </a>
        </div>
      </div>
    </div>
    
    <!-- Center Column: Draggable Comparison Slider -->
    <div class="sf-hero-center">
      <div class="sf-orbit-circle sf-outer-orbit"></div>
      <div class="sf-orbit-circle sf-inner-orbit"></div>
      
      <div class="sf-chameleon-viewport" id="sf-chameleon-viewport">
        <div class="sf-chameleon-glow-base"></div>
        
        <div class="sf-comparison-slider-container" id="sf-comparison-slider-container">
          <!-- Background: Selected Colorway (Right side) -->
          <img src="CHAMELEON_IMAGE_URL" alt="Adapted Chameleon" class="sf-slider-bg-img" id="sf-slider-bg-img">
          
          <!-- Foreground: Fixed Forest Green (Left side) -->
          <div class="sf-slider-fg-wrapper" id="sf-slider-fg-wrapper">
            <img src="CHAMELEON_IMAGE_URL" alt="Original Chameleon" class="sf-slider-fg-img" id="sf-slider-fg-img">
          </div>
          
          <!-- Slider Drag Handle -->
          <div class="sf-slider-handle" id="sf-slider-handle">
            <div class="sf-slider-handle-line"></div>
            <div class="sf-slider-handle-circle">
              <span class="sf-handle-arrow-left">&#9664;</span>
              <span class="sf-handle-arrow-right">&#9654;</span>
            </div>
          </div>
          
          <!-- Invisible Range Overlay -->
          <input type="range" min="0" max="100" value="50" class="sf-slider-range-input" id="sf-slider-range-input">
        </div>
        
        <div class="sf-visual-context-tag">
          <span>ADAPTS TO YOU.</span><br>
          <span class="sf-dim">DESIGNED TO STAND OUT.</span>
        </div>
      </div>
    </div>
    
    <!-- Right Column: Colorway Cards with Polo Thumbnails -->
    <div class="sf-hero-right">
      <div class="sf-shade-selector-header">CHOOSE YOUR SHADE</div>
      <div class="sf-shade-cards-stack">
        <!-- Shade 1: Forest Green -->
        <div class="sf-shade-card sf-active" data-shade="green" data-color="#008F4C" data-index="1">
          <div class="sf-card-bg-gradient"></div>
          <div class="sf-card-left-info">
            <div class="sf-card-num">01</div>
            <div class="sf-card-name">FOREST GREEN</div>
          </div>
          <div class="sf-card-right-preview">
            <img src="POLO_GREEN_URL" alt="Green Polo" class="sf-card-thumbnail">
            <span class="sf-select-indicator"></span>
          </div>
        </div>
        <!-- Shade 2: Navy Blue -->
        <div class="sf-shade-card" data-shade="navy" data-color="#004e89" data-index="2">
          <div class="sf-card-bg-gradient"></div>
          <div class="sf-card-left-info">
            <div class="sf-card-num">02</div>
            <div class="sf-card-name">NAVY BLUE</div>
          </div>
          <div class="sf-card-right-preview">
            <img src="POLO_BLUE_URL" alt="Blue Polo" class="sf-card-thumbnail">
            <span class="sf-select-indicator"></span>
          </div>
        </div>
        <!-- Shade 3: Charcoal Grey -->
        <div class="sf-shade-card" data-shade="grey" data-color="#4a4e69" data-index="3">
          <div class="sf-card-bg-gradient"></div>
          <div class="sf-card-left-info">
            <div class="sf-card-num">03</div>
            <div class="sf-card-name">CHARCOAL GREY</div>
          </div>
          <div class="sf-card-right-preview">
            <img src="POLO_GREY_URL" alt="Grey Polo" class="sf-card-thumbnail">
            <span class="sf-select-indicator"></span>
          </div>
        </div>
        <!-- Shade 4: Sand Beige -->
        <div class="sf-shade-card" data-shade="beige" data-color="#c5a880" data-index="4">
          <div class="sf-card-bg-gradient"></div>
          <div class="sf-card-left-info">
            <div class="sf-card-num">04</div>
            <div class="sf-card-name">SAND BEIGE</div>
          </div>
          <div class="sf-card-right-preview">
            <img src="POLO_BEIGE_URL" alt="Beige Polo" class="sf-card-thumbnail">
            <span class="sf-select-indicator"></span>
          </div>
        </div>
        <!-- Shade 5: Off White -->
        <div class="sf-shade-card" data-shade="white" data-color="#f8f9fa" data-index="5">
          <div class="sf-card-bg-gradient"></div>
          <div class="sf-card-left-info">
            <div class="sf-card-num">05</div>
            <div class="sf-card-name">OFF WHITE</div>
          </div>
          <div class="sf-card-right-preview">
            <img src="POLO_WHITE_URL" alt="White Polo" class="sf-card-thumbnail">
            <span class="sf-select-indicator"></span>
          </div>
        </div>
        <!-- Shade 6: Wine Red -->
        <div class="sf-shade-card" data-shade="wine" data-color="#800020" data-index="6">
          <div class="sf-card-bg-gradient"></div>
          <div class="sf-card-left-info">
            <div class="sf-card-num">06</div>
            <div class="sf-card-name">WINE RED</div>
          </div>
          <div class="sf-card-right-preview">
            <img src="POLO_RED_URL" alt="Red Polo" class="sf-card-thumbnail">
            <span class="sf-select-indicator"></span>
          </div>
        </div>
      </div>
    </div>
    
  </div>
</div>

<!-- Fabric Section -->
<div class="sf-fabric-section" id="sf-fabric">
  <canvas id="sf-fabric-canvas"></canvas>
  <div class="sf-fabric-title-overlay">
    <span class="sf-section-tag">FABRIC INNOVATION</span>
    <h2>CRAFTED TO BELONG.<br>DESIGNED TO STAND APART.</h2>
  </div>
  <div class="sf-fabric-features-container">
    <div class="sf-fabric-feature-card">
      <div class="sf-feat-icon">✨</div>
      <h3>Soft Stretch</h3>
      <p>Premium cotton-elastane triblend offers maximum flexibility.</p>
    </div>
    <div class="sf-fabric-feature-card">
      <div class="sf-feat-icon">💨</div>
      <h3>Breathable</h3>
      <p>Engineered micro-knit allows optimal airflow keeping you cool.</p>
    </div>
    <div class="sf-fabric-feature-card">
      <div class="sf-feat-icon">🛡️</div>
      <h3>All Day Fresh</h3>
      <p>Anti-odour treatment eliminates odor-causing bacteria.</p>
    </div>
    <div class="sf-fabric-feature-card">
      <div class="sf-feat-icon">🛡️</div>
      <h3>Durable</h3>
      <p>Strong long-staple fibers prevent pilling and hold shape.</p>
    </div>
  </div>
</div>

<!-- Environment Scroller Section -->
<div class="sf-env-section" id="sf-environments">
  <div class="sf-env-panels-wrapper">
    <div class="sf-env-fixed-chameleon-container">
      <div class="sf-env-chameleon-platform"></div>
      <img src="CHAMELEON_IMAGE_URL" alt="Walking Chameleon" class="sf-env-chameleon-img" id="sf-env-chameleon-img">
    </div>
    
    <div class="sf-env-panel" data-env="office" data-color="#004e89">
      <div class="sf-env-content">
        <span class="sf-env-label">01 / WORK MODE</span>
        <h2>THE OFFICE</h2>
        <p>Adapts to corporate blazers and executive boardrooms.</p>
      </div>
    </div>
    <div class="sf-env-panel" data-env="golf" data-color="#008F4C">
      <div class="sf-env-content">
        <span class="sf-env-label">02 / CASUAL ACTIVE</span>
        <h2>THE GOLF COURSE</h2>
        <p>Adapts to outdoor greens with active breathability.</p>
      </div>
    </div>
    <div class="sf-env-panel" data-env="night" data-color="#111111">
      <div class="sf-env-content">
        <span class="sf-env-label">03 / TRANSITION HOUR</span>
        <h2>THE CITY NIGHTS</h2>
        <p>Adapts to urban streetlights with charcoal details.</p>
      </div>
    </div>
    <div class="sf-env-panel" data-env="dinner" data-color="#800020">
      <div class="sf-env-content">
        <span class="sf-env-label">04 / SOCIAL ELEGANCE</span>
        <h2>THE DINNER</h2>
        <p>Adapts to dim-lit, premium evening aesthetics.</p>
      </div>
    </div>
    <div class="sf-env-panel" data-env="beach" data-color="#c5a880">
      <div class="sf-env-content">
        <span class="sf-env-label">05 / WEEKEND ESCAPE</span>
        <h2>THE VACATION BEACH</h2>
        <p>Adapts to warm sea breezes and relaxed linen wear.</p>
      </div>
    </div>
  </div>
</div>

<style>
/* CSS Namespaced styles to prevent colliding with Shopify themes */
:root {
  --sf-accent-color: #008F4C;
  --sf-accent-glow: rgba(0, 143, 76, 0.45);
}

#sf-noise-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 99;
  pointer-events: none;
  opacity: 0.04;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

#sf-cursor-glow {
  position: fixed;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--sf-accent-glow) 0%, rgba(0,0,0,0) 70%);
  z-index: 0;
  pointer-events: none;
  transform: translate(-50%, -50%);
  opacity: 0;
}

#sf-bg-particle-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;
  pointer-events: none;
}

.sf-hero-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background-color: #05070a;
  color: #fff;
  font-family: 'Inter', sans-serif;
  overflow: hidden;
  z-index: 1;
}

.sf-hero-grid {
  display: grid;
  grid-template-columns: 1fr 1.3fr 0.9fr;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 40px 60px;
  align-items: center;
  gap: 40px;
}

.sf-hero-left { display: flex; gap: 40px; }

.sf-vertical-indicators {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 10px;
}

.sf-vertical-indicators .sf-indicator {
  font-size: 0.8rem;
  color: #9ca3af;
  cursor: pointer;
  position: relative;
  padding-left: 15px;
}

.sf-vertical-indicators .sf-indicator::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 6px;
  height: 2px;
  background-color: #9ca3af;
}

.sf-vertical-indicators .sf-indicator.sf-active {
  color: var(--sf-accent-color);
}

.sf-vertical-indicators .sf-indicator.sf-active::before {
  width: 12px;
  background-color: var(--sf-accent-color);
}

.sf-tag-line {
  color: var(--sf-accent-color);
  font-weight: 700;
  font-size: 0.9rem;
  letter-spacing: 2px;
  margin-bottom: 16px;
}

.sf-hero-title {
  font-size: 4.8rem;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -2px;
  margin-bottom: 24px;
}

.sf-highlight-italic {
  font-style: italic;
  font-weight: 400;
  color: var(--sf-accent-color);
  text-shadow: 0 0 15px var(--sf-accent-glow);
}

.sf-hero-description {
  color: #9ca3af;
  font-size: 1.05rem;
  margin-bottom: 40px;
  max-width: 380px;
}

.sf-btn-primary-outline {
  border: 1px solid var(--sf-accent-color);
  color: #fff;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 1px;
  padding: 14px 28px;
  border-radius: 4px;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.3s ease;
}

.sf-btn-primary-outline:hover {
  background-color: var(--sf-accent-color);
  box-shadow: 0 0 25px var(--sf-accent-glow);
}

.sf-hero-center {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 520px;
}

.sf-orbit-circle {
  position: absolute;
  border-radius: 50%;
  border: 1px dashed rgba(255,255,255,0.06);
  pointer-events: none;
}

.sf-outer-orbit { width: 480px; height: 480px; animation: sf-rotate-orbit 40s linear infinite; }
.sf-inner-orbit { width: 400px; height: 400px; border-color: var(--sf-accent-glow); border-style: dotted; animation: sf-rotate-orbit 20s linear infinite reverse; }

@keyframes sf-rotate-orbit {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.sf-chameleon-viewport {
  position: relative;
  width: 350px;
  height: 420px;
  display: flex;
  justify-content: center;
  align-items: center;
  perspective: 1000px;
}

.sf-chameleon-glow-base {
  position: absolute;
  width: 250px;
  height: 250px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--sf-accent-glow) 0%, rgba(0,0,0,0) 70%);
  filter: blur(10px);
}

/* Image comparison styling */
.sf-comparison-slider-container {
  position: relative;
  width: 350px;
  height: 420px;
  border-radius: 12px;
  overflow: hidden;
  user-select: none;
  z-index: 2;
  box-shadow: 0 15px 35px rgba(0,0,0,0.85);
  transform-origin: bottom center;
  transition: transform 0.5s ease;
}

.sf-slider-bg-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  pointer-events: none;
  transition: filter 1.5s ease;
}

.sf-slider-fg-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: var(--slider-pos, 50%);
  overflow: hidden;
  z-index: 2;
  pointer-events: none;
}

.sf-slider-fg-img {
  width: 350px;
  height: 100%;
  object-fit: contain;
  display: block;
  max-width: none;
  pointer-events: none;
  transition: filter 1.5s ease;
}

.sf-slider-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--slider-pos, 50%);
  width: 2px;
  background-color: var(--sf-accent-color);
  z-index: 3;
  pointer-events: none;
  transform: translateX(-50%);
  transition: background-color 1.5s ease;
}

.sf-slider-handle-line { width: 100%; height: 100%; background-color: inherit; }
.sf-slider-handle-circle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #05070a;
  border: 2px solid var(--sf-accent-color);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  font-size: 0.55rem;
  color: #fff;
  box-shadow: 0 0 15px rgba(0,0,0,0.8);
  transition: border-color 1.5s ease;
}

.sf-slider-range-input {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: ew-resize;
  z-index: 4;
  margin: 0;
}

/* Shade classes for interactive morphing in Custom Liquid */
.sf-shade-green-active { filter: drop-shadow(0 5px 15px rgba(0,0,0,0.5)); }
.sf-shade-navy-active { filter: hue-rotate(140deg) saturate(1.4) brightness(0.7) drop-shadow(0 5px 15px rgba(0,0,0,0.5)); }
.sf-shade-grey-active { filter: grayscale(1) brightness(0.65) contrast(1.1) drop-shadow(0 5px 15px rgba(0,0,0,0.5)); }
.sf-shade-beige-active { filter: sepia(0.4) saturate(0.85) brightness(1.05) drop-shadow(0 5px 15px rgba(0,0,0,0.5)); }
.sf-shade-white-active { filter: brightness(1.45) grayscale(1) contrast(0.9) drop-shadow(0 5px 15px rgba(0,0,0,0.5)); }
.sf-shade-wine-active { filter: hue-rotate(240deg) saturate(1.4) brightness(0.6) drop-shadow(0 5px 15px rgba(0,0,0,0.5)); }

.sf-visual-context-tag {
  position: absolute;
  bottom: 0px;
  right: -50px;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 1px;
  line-height: 1.4;
  color: #fff;
  z-index: 3;
  text-align: right;
}

.sf-visual-context-tag .sf-dim { color: #9ca3af; }

.sf-hero-right { display: flex; flex-direction: column; }
.sf-shade-selector-header { font-weight: 700; font-size: 0.85rem; letter-spacing: 2px; color: #9ca3af; margin-bottom: 24px; }
.sf-shade-cards-stack { display: flex; flex-direction: column; gap: 12px; }

.sf-shade-card {
  position: relative;
  background: rgba(14, 22, 38, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 12px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
}

.sf-card-bg-gradient {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0) 100%);
  z-index: 1;
}

.sf-card-left-info { display: flex; flex-direction: column; gap: 4px; z-index: 2; }
.sf-shade-card .sf-card-num { font-size: 0.8rem; color: #9ca3af; }
.sf-shade-card .sf-card-name { font-size: 0.85rem; letter-spacing: 1px; color: #fff; }
.sf-card-right-preview { display: flex; align-items: center; gap: 12px; z-index: 2; }

.sf-card-thumbnail {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid rgba(255, 255, 255, 0.15);
  transition: all 0.3s ease;
}

.sf-select-indicator { width: 10px; height: 10px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.3); }

.sf-shade-card:hover { transform: translateX(-4px); border-color: rgba(255,255,255,0.15); }
.sf-shade-card:hover .sf-card-thumbnail { transform: scale(1.1); border-color: rgba(255,255,255,0.4); }
.sf-shade-card.sf-active { border-color: var(--sf-accent-color); box-shadow: 0 0 15px var(--sf-accent-glow); }
.sf-shade-card.sf-active .sf-card-num, .sf-shade-card.sf-active .sf-card-name { color: var(--sf-accent-color); }
.sf-shade-card.sf-active .sf-card-thumbnail { border-color: var(--sf-accent-color); }
.sf-shade-card.sf-active .sf-select-indicator { background-color: var(--sf-accent-color); border-color: var(--sf-accent-color); }

.sf-fabric-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  padding: 100px 40px;
  background-color: #040608;
  z-index: 1;
}

#sf-fabric-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  opacity: 0.75;
}

.sf-fabric-title-overlay { position: relative; z-index: 2; text-align: center; margin-bottom: 60px; }
.sf-section-tag { color: var(--sf-accent-color); font-weight: 700; font-size: 0.85rem; letter-spacing: 2px; margin-bottom: 12px; display: block; }
.sf-fabric-title-overlay h2 { font-size: 3.6rem; font-weight: 800; color: #fff; }
.sf-fabric-features-container { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; width: 100%; max-width: 1200px; position: relative; z-index: 3; }

.sf-fabric-feature-card {
  background: rgba(14, 22, 38, 0.65);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  padding: 32px 24px;
  border-radius: 12px;
  transition: all 0.3s ease;
  transform: translateY(30px);
  opacity: 0;
}

.sf-fabric-feature-card:hover { transform: translateY(-4px) !important; border-color: var(--sf-accent-color); box-shadow: 0 10px 25px var(--sf-accent-glow); }
.sf-feat-icon { font-size: 2.2rem; margin-bottom: 16px; }
.sf-fabric-feature-card h3 { font-weight: 700; font-size: 1.25rem; margin-bottom: 12px; color: #fff; }
.sf-fabric-feature-card p { color: #9ca3af; font-size: 0.9rem; }

.sf-env-section { position: relative; background-color: #020305; z-index: 2; }
.sf-env-panels-wrapper { position: relative; width: 100%; }
.sf-env-panel { min-height: 100vh; width: 100%; display: flex; align-items: center; padding: 80px 10%; position: relative; }
.sf-env-content { max-width: 480px; position: relative; z-index: 5; }
.sf-env-label { color: var(--sf-accent-color); font-weight: 700; font-size: 0.85rem; letter-spacing: 2px; margin-bottom: 16px; display: block; }
.sf-env-panel h2 { font-size: 3.8rem; font-weight: 800; color: #fff; margin-bottom: 20px; }
.sf-env-panel p { color: #9ca3af; font-size: 1.1rem; }

.sf-env-fixed-chameleon-container {
  position: fixed;
  top: 50%;
  right: 15%;
  transform: translateY(-50%);
  width: 320px;
  height: 380px;
  z-index: 4;
  pointer-events: none;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
  visibility: hidden;
}

.sf-env-chameleon-platform {
  position: absolute;
  bottom: 0px;
  width: 320px;
  height: 35px;
  background: radial-gradient(ellipse at center, var(--sf-accent-glow) 0%, rgba(0,0,0,0) 70%);
  border-radius: 50%;
  filter: blur(4px);
  z-index: 1;
}

.sf-env-chameleon-img {
  width: 100%;
  height: auto;
  z-index: 2;
  position: relative;
  filter: drop-shadow(0 15px 25px rgba(0,0,0,0.85));
  transform-origin: bottom center;
}

.sf-env-chameleon-img.sf-walking {
  animation: sf-env-walk-bob 0.4s infinite alternate ease-in-out;
}

@keyframes sf-env-walk-bob {
  0% { transform: translateY(0) rotate(-4deg) scaleY(0.97) scaleX(1.02); }
  100% { transform: translateY(-12px) rotate(4deg) scaleY(1.03) scaleX(0.97); }
}

@media (max-width: 1024px) {
  .sf-hero-grid { grid-template-columns: 1fr; text-align: center; }
  .sf-hero-left { justify-content: center; }
  .sf-hero-description { margin-left: auto; margin-right: auto; }
  .sf-visual-context-tag { right: 0; left: 0; text-align: center; }
  .sf-fabric-features-container { grid-template-columns: 1fr 1fr; }
  .sf-env-fixed-chameleon-container { display: none; }
}
</style>

<script>
document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  // 1. Lenis Smooth Scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => { lenis.raf(time * 1000); });

  // 2. Cursor Glow Follower
  const cursorGlow = document.getElementById("sf-cursor-glow");
  window.addEventListener("mousemove", (e) => {
    cursorGlow.style.opacity = 1;
    gsap.to(cursorGlow, { left: e.clientX, top: e.clientY, duration: 0.3, ease: "power2.out" });
  });

  // 3. Particles Canvas
  const pCanvas = document.getElementById("sf-bg-particle-canvas");
  const pCtx = pCanvas.getContext("2d");
  let particles = [];
  let particleColor = "#008F4C";

  function resizeParticlesCanvas() { pCanvas.width = window.innerWidth; pCanvas.height = window.innerHeight; }
  resizeParticlesCanvas();
  window.addEventListener("resize", resizeParticlesCanvas);

  class Particle {
    constructor(x, y) {
      this.x = x || Math.random() * pCanvas.width;
      this.y = y || Math.random() * pCanvas.height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * -0.6 - 0.1;
      this.color = particleColor;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.speedX; this.y += this.speedY;
      if (this.y < 0) { this.y = pCanvas.height; this.x = Math.random() * pCanvas.width; }
    }
    draw() {
      pCtx.save(); pCtx.globalAlpha = this.alpha; pCtx.beginPath();
      pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      pCtx.fillStyle = this.color; pCtx.fill(); pCtx.restore();
    }
  }

  for (let i = 0; i < 60; i++) particles.push(new Particle());

  function animateParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // 4. Hero Parallax
  const heroSection = document.querySelector(".sf-hero-section");
  const sliderContainer = document.getElementById("sf-comparison-slider-container");
  
  heroSection.addEventListener("mousemove", (e) => {
    const normX = (e.clientX / window.innerWidth) - 0.5;
    const normY = (e.clientY / window.innerHeight) - 0.5;
    gsap.to(sliderContainer, { rotateX: -normY * 10, rotateY: normX * 10, scale: 1.02, duration: 0.5, ease: "power2.out" });
  });
  
  heroSection.addEventListener("mouseleave", () => {
    gsap.to(sliderContainer, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.8 });
  });

  // 5. Comparison Slider Input Listener
  const rangeInput = document.getElementById("sf-slider-range-input");
  rangeInput.addEventListener("input", (e) => {
    sliderContainer.style.setProperty("--slider-pos", e.target.value + "%");
  });

  // 6. Shade Customizer Morph
  const shadeCards = document.querySelectorAll(".sf-shade-card");
  const indicators = document.querySelectorAll(".sf-vertical-indicators .sf-indicator");
  const sliderBgImg = document.getElementById("sf-slider-bg-img");
  const sliderFgImg = document.getElementById("sf-slider-fg-img");

  sliderFgImg.className = "sf-slider-fg-img sf-shade-green-active";

  shadeCards.forEach(card => {
    card.addEventListener("click", () => {
      if (card.classList.contains("sf-active")) return;
      shadeCards.forEach(c => c.classList.remove("sf-active"));
      card.classList.add("sf-active");

      const idx = card.getAttribute("data-index");
      indicators.forEach(ind => {
        if (ind.getAttribute("data-index") === idx) ind.classList.add("sf-active");
        else ind.classList.remove("sf-active");
      });

      const shadeKey = card.getAttribute("data-shade");
      const shadeColor = card.getAttribute("data-color");

      sliderBgImg.className = "sf-slider-bg-img";
      sliderBgImg.classList.add(`sf-shade-${shadeKey}-active`);

      gsap.timeline()
        .to(sliderContainer, { scale: 0.96, duration: 0.15 })
        .to(sliderContainer, { scale: 1.04, duration: 0.25 })
        .to(sliderContainer, { scale: 1, duration: 0.3 });

      gsap.to("html", {
        "--sf-accent-color": shadeColor,
        "--sf-accent-glow": shadeColor + "73",
        duration: 1.2
      });

      particleColor = shadeColor;
    });
  });

  // 7. Waving Fabric Canvas
  const fCanvas = document.getElementById("sf-fabric-canvas");
  const fCtx = fCanvas.getContext("2d");
  let fabricTime = 0;
  let waveHeightMultiplier = 15;

  function resizeFabricCanvas() { fCanvas.width = fCanvas.parentElement.clientWidth; fCanvas.height = fCanvas.parentElement.clientHeight; }
  resizeFabricCanvas();
  window.addEventListener("resize", resizeFabricCanvas);

  function drawFabricMesh() {
    fCtx.clearRect(0, 0, fCanvas.width, fCanvas.height);
    fCtx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    fCtx.lineWidth = 1;
    const cols = 24; const rows = 18;
    const colSpacing = fCanvas.width / (cols - 1); const rowSpacing = fCanvas.height / (rows - 1);
    let grid = [];
    for (let r = 0; r < rows; r++) {
      grid[r] = [];
      for (let c = 0; c < cols; c++) {
        const offset = Math.sin(c * 0.2 + fabricTime) * Math.cos(r * 0.15 + fabricTime * 0.7) * waveHeightMultiplier;
        grid[r][c] = { x: c * colSpacing, y: r * rowSpacing + offset };
      }
    }
    for (let r = 0; r < rows; r++) {
      fCtx.beginPath(); fCtx.moveTo(grid[r][0].x, grid[r][0].y);
      for (let c = 1; c < cols; c++) fCtx.lineTo(grid[r][c].x, grid[r][c].y);
      fCtx.stroke();
    }
    for (let c = 0; c < cols; c++) {
      fCtx.beginPath(); fCtx.moveTo(grid[0][c].x, grid[0][c].y);
      for (let r = 1; r < rows; r++) fCtx.lineTo(grid[r][c].x, grid[r][c].y);
      fCtx.stroke();
    }
    fabricTime += 0.015;
    requestAnimationFrame(drawFabricMesh);
  }
  drawFabricMesh();

  gsap.fromTo(".sf-fabric-feature-card", 
    { opacity: 0, y: 50 },
    {
      opacity: 1, y: 0, stagger: 0.15, duration: 1.0,
      scrollTrigger: { trigger: ".sf-fabric-features-container", start: "top 80%", toggleActions: "play none none none" }
    }
  );

  ScrollTrigger.create({
    trigger: "#sf-fabric", start: "top bottom", end: "bottom top",
    onUpdate: (self) => {
      const speed = Math.abs(self.getVelocity()) * 0.015;
      waveHeightMultiplier = Math.max(15, Math.min(65, 15 + speed));
    }
  });

  // 8. Fixed Environmental Morph
  const envContainer = document.querySelector(".sf-env-fixed-chameleon-container");
  const envImg = document.getElementById("sf-env-chameleon-img");

  gsap.fromTo(envContainer,
    { opacity: 0, visibility: "hidden" },
    {
      opacity: 1, visibility: "visible", duration: 0.5,
      scrollTrigger: { trigger: "#sf-environments", start: "top 60%", end: "bottom 30%", toggleActions: "play reverse play reverse" }
    }
  );

  let scrollTimeout;
  window.addEventListener("scroll", () => {
    envImg.classList.add("sf-walking");
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => { envImg.classList.remove("sf-walking"); }, 150);
  });

  const envPanels = document.querySelectorAll(".sf-env-panel");
  envPanels.forEach(panel => {
    const env = panel.getAttribute("data-env");
    const color = panel.getAttribute("data-color");
    let filterClass = "sf-shade-green-active";
    if (env === "office") filterClass = "sf-shade-navy-active";
    if (env === "golf") filterClass = "sf-shade-green-active";
    if (env === "night") filterClass = "sf-shade-grey-active";
    if (env === "dinner") filterClass = "sf-shade-wine-active";
    if (env === "beach") filterClass = "sf-shade-beige-active";

    ScrollTrigger.create({
      trigger: panel, start: "top 45%", end: "bottom 45%",
      onToggle: (self) => {
        if (self.isActive) {
          envImg.className = "sf-env-chameleon-img sf-walking " + filterClass;
          gsap.to("html", { "--sf-accent-color": color, "--sf-accent-glow": color + "73", duration: 1.0 });
        }
      }
    });
  });
});
</script>
```
