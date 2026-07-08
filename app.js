// app.js - United Colors of Benetton P365 Premium Campaign Storefront

document.addEventListener("DOMContentLoaded", () => {
  
  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);

  // 1. Initialize Lenis Smooth Scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1.1,
    infinite: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Connect Lenis to GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);


  // 2. Cursor Glow Follower
  const cursorGlow = document.getElementById("cursor-glow");
  let isMouseActive = false;

  window.addEventListener("mousemove", (e) => {
    if (!isMouseActive) {
      cursorGlow.style.opacity = 1;
      isMouseActive = true;
    }
    // Smooth follow using GSAP
    gsap.to(cursorGlow, {
      left: e.clientX,
      top: e.clientY,
      duration: 0.3,
      ease: "power2.out"
    });
  });

  document.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = 0;
    isMouseActive = false;
  });


  // 3. Background Particle Canvas Simulation
  const pCanvas = document.getElementById("bg-particle-canvas");
  const pCtx = pCanvas.getContext("2d");
  let particles = [];
  let particleColor = "#008F4C"; // Default Benetton green

  function resizeParticlesCanvas() {
    pCanvas.width = window.innerWidth;
    pCanvas.height = window.innerHeight;
  }
  resizeParticlesCanvas();
  window.addEventListener("resize", resizeParticlesCanvas);

  class Particle {
    constructor(x, y, size, speedX, speedY, color) {
      this.x = x || Math.random() * pCanvas.width;
      this.y = y || Math.random() * pCanvas.height;
      this.size = size || Math.random() * 2.5 + 0.5;
      this.speedX = speedX || Math.random() * 0.4 - 0.2;
      this.speedY = speedY || Math.random() * -0.6 - 0.1; // Floating upwards
      this.color = color || particleColor;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.life = 1;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around screen
      if (this.y < 0) {
        this.y = pCanvas.height;
        this.x = Math.random() * pCanvas.width;
      }
      if (this.x < 0 || this.x > pCanvas.width) {
        this.speedX = -this.speedX;
      }
    }

    draw() {
      pCtx.save();
      pCtx.globalAlpha = this.alpha * this.life;
      pCtx.beginPath();
      pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      pCtx.fillStyle = this.color;
      pCtx.fill();
      pCtx.restore();
    }
  }

  // Populate initial particles
  const totalParticles = 75;
  for (let i = 0; i < totalParticles; i++) {
    particles.push(new Particle());
  }

  // Trigger temporary burst of particles
  function triggerParticleBurst(count, color) {
    const startX = pCanvas.width / 2;
    const startY = pCanvas.height / 2;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 1.5;
      const size = Math.random() * 3 + 1;
      particles.push(new Particle(
        startX + Math.cos(angle) * 80,
        startY + Math.sin(angle) * 80,
        size,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        color
      ));
    }
    // Limit total particles to prevent performance drag
    if (particles.length > 250) {
      particles.splice(totalParticles, particles.length - 250);
    }
  }

  // Animation frame loop for particles
  function animateParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    particles.forEach((p, idx) => {
      p.update();
      p.draw();
      // Slowly decay burst particles
      if (idx >= totalParticles) {
        p.alpha -= 0.003;
        if (p.alpha <= 0) {
          particles.splice(idx, 1);
        }
      }
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();


  // 4. Hero Parallax Mouse Reaction (Tilts the slider container)
  const heroSection = document.getElementById("hero");
  const sliderContainer = document.getElementById("comparison-slider-container");
  const innerOrbit = document.querySelector(".inner-orbit");
  const outerOrbit = document.querySelector(".outer-orbit");
  const heroDescription = document.querySelector(".hero-description");
  const heroTitle = document.querySelector(".hero-title");

  heroSection.addEventListener("mousemove", (e) => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Normalized coordinates relative to screen center (-0.5 to 0.5)
    const normX = (e.clientX / width) - 0.5;
    const normY = (e.clientY / height) - 0.5;

    // Tilt comparison slider in 3D (max 10 degrees)
    const tiltX = -normY * 10;
    const tiltY = normX * 10;
    gsap.to(sliderContainer, {
      rotateX: tiltX,
      rotateY: tiltY,
      scale: 1.02,
      duration: 0.5,
      ease: "power2.out"
    });

    // Parallel translation shifts
    gsap.to(innerOrbit, { x: normX * 30, y: normY * 30, duration: 0.6, ease: "power2.out" });
    gsap.to(outerOrbit, { x: -normX * 15, y: -normY * 15, duration: 0.6, ease: "power2.out" });
    gsap.to(heroTitle, { x: normX * 12, y: normY * 8, duration: 0.8, ease: "power2.out" });
    gsap.to(heroDescription, { x: normX * 8, y: normY * 5, duration: 0.8, ease: "power2.out" });
  });

  heroSection.addEventListener("mouseleave", () => {
    // Smooth return to static posture
    gsap.to(sliderContainer, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.8, ease: "power2.out" });
    gsap.to([innerOrbit, outerOrbit, heroTitle, heroDescription], { x: 0, y: 0, duration: 0.8, ease: "power2.out" });
  });


  // 5. Image Comparison Slider Drag Logic
  const sliderRangeInput = document.getElementById("slider-range-input");
  
  // Update CSS position property based on slider range value
  sliderRangeInput.addEventListener("input", (e) => {
    const val = e.target.value;
    sliderContainer.style.setProperty("--slider-pos", val + "%");
  });


  // 6. Shade Customizer Selector (The Dynamic Morph Core)
  const shadeCards = document.querySelectorAll(".shade-card");
  const verticalIndicators = document.querySelectorAll(".vertical-indicators .indicator");
  const sliderBgImg = document.getElementById("slider-bg-img"); // Represents the selected color (right side)
  const sliderFgImg = document.getElementById("slider-fg-img"); // Represents Forest Green (left side)

  // Keep foreground image locked to green filter
  sliderFgImg.className = "slider-fg-img shade-green-active";

  shadeCards.forEach(card => {
    card.addEventListener("click", () => {
      if (card.classList.contains("active")) return;

      // Active state class updates
      shadeCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");

      const idx = card.getAttribute("data-index");
      verticalIndicators.forEach(ind => {
        if (ind.getAttribute("data-index") === idx) {
          ind.classList.add("active");
        } else {
          ind.classList.remove("active");
        }
      });

      // Extract configuration values
      const shadeKey = card.getAttribute("data-shade");
      const shadeColor = card.getAttribute("data-color");

      // Morph background image filter (right side of the split)
      sliderBgImg.className = "slider-bg-img";
      sliderBgImg.classList.add(`shade-${shadeKey}-active`);

      // Glitch scale jump on the container
      gsap.timeline()
        .to(sliderContainer, { scale: 0.96, duration: 0.15, ease: "power1.in" })
        .to(sliderContainer, { scale: 1.04, duration: 0.25, ease: "power2.out" })
        .to(sliderContainer, { scale: 1, duration: 0.3, ease: "power2.out" });

      // Update Root Variables for page-wide transitions
      gsap.to("html", {
        "--accent-color": shadeColor,
        "--accent-glow": shadeColor + "73", // Append transparency 45%
        duration: 1.2,
        ease: "power2.out"
      });

      // Update local particle settings
      particleColor = shadeColor;
      triggerParticleBurst(40, shadeColor);
    });
  });


  // 7. Waving Fabric Canvas Simulation (Scroll Waves)
  const fCanvas = document.getElementById("fabric-canvas");
  const fCtx = fCanvas.getContext("2d");
  let fabricTime = 0;
  let waveHeightMultiplier = 15; // Controlled dynamically by scroll

  function resizeFabricCanvas() {
    fCanvas.width = fCanvas.parentElement.clientWidth;
    fCanvas.height = fCanvas.parentElement.clientHeight;
  }
  resizeFabricCanvas();
  window.addEventListener("resize", resizeFabricCanvas);

  function drawFabricMesh() {
    fCtx.clearRect(0, 0, fCanvas.width, fCanvas.height);
    fCtx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    fCtx.lineWidth = 1;

    const cols = 28;
    const rows = 20;
    const colSpacing = fCanvas.width / (cols - 1);
    const rowSpacing = fCanvas.height / (rows - 1);

    // Grid nodes array
    let grid = [];
    for (let r = 0; r < rows; r++) {
      grid[r] = [];
      for (let c = 0; c < cols; c++) {
        const x = c * colSpacing;
        const y = r * rowSpacing;
        
        // Waving algorithm using double sine formula
        const offset = Math.sin(c * 0.2 + fabricTime) * Math.cos(r * 0.15 + fabricTime * 0.7) * waveHeightMultiplier;
        grid[r][c] = { x: x, y: y + offset };
      }
    }

    // Draw horizontal weaves
    for (let r = 0; r < rows; r++) {
      fCtx.beginPath();
      fCtx.moveTo(grid[r][0].x, grid[r][0].y);
      for (let c = 1; c < cols; c++) {
        fCtx.lineTo(grid[r][c].x, grid[r][c].y);
      }
      fCtx.stroke();
    }

    // Draw vertical weaves
    for (let c = 0; c < cols; c++) {
      fCtx.beginPath();
      fCtx.moveTo(grid[0][c].x, grid[0][c].y);
      for (let r = 1; r < rows; r++) {
        fCtx.lineTo(grid[r][c].x, grid[r][c].y);
      }
      fCtx.stroke();
    }

    // Slow dynamic speed factor
    fabricTime += 0.015;
    requestAnimationFrame(drawFabricMesh);
  }
  drawFabricMesh();


  // 8. GSAP ScrollTriggers & Viewport Animations
  
  // Fabric Section Features Emergence
  gsap.fromTo(".fabric-feature-card", 
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.15,
      duration: 1.0,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".fabric-features-container",
        start: "top 80%",
        end: "bottom 50%",
        toggleActions: "play none none none"
      }
    }
  );

  // Waving velocity multiplier hook into scroll speed
  ScrollTrigger.create({
    trigger: "#fabric",
    start: "top bottom",
    end: "bottom top",
    onUpdate: (self) => {
      // Increase wave amplitude proportional to scroll speed
      const speed = Math.abs(self.getVelocity()) * 0.015;
      waveHeightMultiplier = Math.max(15, Math.min(65, 15 + speed));
    }
  });


  // 9. Dynamic Environment Morph Scroller
  const envPanelsWrapper = document.querySelector(".env-panels-wrapper");
  const envChameleonContainer = document.querySelector(".env-fixed-chameleon-container");
  const envChameleonImg = document.getElementById("env-fixed-chameleon-img");

  // Reveal fixed container when entering scroller section
  gsap.fromTo(envChameleonContainer,
    { opacity: 0, visibility: "hidden" },
    {
      opacity: 1,
      visibility: "visible",
      duration: 0.5,
      scrollTrigger: {
        trigger: "#environments",
        start: "top 60%",
        end: "bottom 30%",
        toggleActions: "play reverse play reverse",
      }
    }
  );

  // Scroll start/stop walk wiggle detection
  let scrollTimeout;
  window.addEventListener("scroll", () => {
    const rect = envPanelsWrapper.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      envChameleonImg.classList.add("walking");
      
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        envChameleonImg.classList.remove("walking");
      }, 150);
    }
  });

  // Track panel scroll triggers to morph fixed chameleon skin and accent colors
  const envPanels = document.querySelectorAll(".env-panel");
  envPanels.forEach(panel => {
    const env = panel.getAttribute("data-env");
    const color = panel.getAttribute("data-color");
    
    // Select filter layout based on environmental theme
    let filterClass = "shade-green-active";
    if (env === "office") filterClass = "shade-navy-active";
    if (env === "golf") filterClass = "shade-green-active";
    if (env === "night") filterClass = "shade-grey-active";
    if (env === "dinner") filterClass = "shade-wine-active";
    if (env === "beach") filterClass = "shade-beige-active";

    ScrollTrigger.create({
      trigger: panel,
      start: "top 45%",
      end: "bottom 45%",
      onToggle: (self) => {
        if (self.isActive) {
          // Morph skin color
          envChameleonImg.className = "env-chameleon-img walking";
          envChameleonImg.classList.add(filterClass);

          // Update page-wide variable
          gsap.to("html", {
            "--accent-color": color,
            "--accent-glow": color + "73",
            duration: 1.0,
            ease: "power2.out"
          });
        }
      }
    });
  });

});
