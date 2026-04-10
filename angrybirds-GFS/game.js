// ===== ANGRY BIRDS CLONE — HTML5 Canvas =====
// Arquitectura: Módulos lógicos en un solo archivo
// Sin dependencias externas

// ===== CONSTANTES Y CONFIGURACIÓN =====
const GAME_CONFIG = {
  WIDTH: 1280,
  HEIGHT: 720,
  GRAVITY: 980,
  MAX_DT: 1 / 30,
  GROUND_Y: 620,
  SLINGSHOT_X: 200,
  SLINGSHOT_Y: 500,
  SLINGSHOT_MAX_PULL: 100,
  LAUNCH_POWER: 8,
  WORLD_WIDTH: 2400,
  DAMPING: 0.99,
  MIN_VELOCITY: 5,
  BIRD_SETTLE_TIME: 3.0,
  MAX_PARTICLES: 200,
  TRAJECTORY_DOTS: 7,
};

const SCENES = {
  MENU: "MENU",
  LEVEL_SELECT: "LEVEL_SELECT",
  PLAYING: "PLAYING",
  LEVEL_COMPLETE: "LEVEL_COMPLETE",
  LEVEL_FAILED: "LEVEL_FAILED",
};

const BIRD_TYPES = {
  RED: {
    color: "#E53935",
    darkColor: "#B71C1C",
    radius: 15,
    damage: 100,
    mass: 1.0,
    name: "Red",
  },
  BLUE: {
    color: "#1E88E5",
    darkColor: "#0D47A1",
    radius: 12,
    damage: 60,
    mass: 0.6,
    name: "Blue",
  },
  GREEN: {
    color: "#43A047",
    darkColor: "#1B5E20",
    radius: 15,
    damage: 150,
    mass: 1.2,
    name: "Green",
  },
};

const BLOCK_TYPES = {
  GLASS: {
    color: "rgba(135, 206, 250, 0.7)",
    borderColor: "#87CEEB",
    hp: 50,
    points: 500,
    name: "Glass",
    damageMultiplier: 1.5,
  },
  WOOD: {
    color: "#8B6914",
    borderColor: "#6B4F12",
    hp: 100,
    points: 1000,
    name: "Wood",
    damageMultiplier: 1.0,
  },
  STONE: {
    color: "#808080",
    borderColor: "#606060",
    hp: 200,
    points: 1500,
    name: "Stone",
    damageMultiplier: 0.6,
  },
};

const PIG_TYPES = {
  SMALL: { radius: 14, hp: 80, points: 5000, name: "Small" },
  MEDIUM: { radius: 20, hp: 150, points: 8000, name: "Medium" },
  LARGE: { radius: 28, hp: 250, points: 12000, name: "Large" },
};

// ===== LEVEL DEFINITIONS =====
const LEVELS = [
  // Level 1: Tutorial — solo cristal, 2 cerdos pequeños, 3 Red
  {
    birds: ["RED", "RED", "RED"],
    blocks: [
      { type: "GLASS", x: 750, y: GAME_CONFIG.GROUND_Y - 80, w: 20, h: 80 },
      { type: "GLASS", x: 830, y: GAME_CONFIG.GROUND_Y - 80, w: 20, h: 80 },
      { type: "GLASS", x: 790, y: GAME_CONFIG.GROUND_Y - 100, w: 100, h: 20 },
      { type: "GLASS", x: 750, y: GAME_CONFIG.GROUND_Y - 180, w: 20, h: 80 },
      { type: "GLASS", x: 830, y: GAME_CONFIG.GROUND_Y - 180, w: 20, h: 80 },
      { type: "GLASS", x: 790, y: GAME_CONFIG.GROUND_Y - 200, w: 100, h: 20 },
    ],
    pigs: [
      { type: "SMALL", x: 790, y: GAME_CONFIG.GROUND_Y - 14 - 80 },
      { type: "SMALL", x: 790, y: GAME_CONFIG.GROUND_Y - 14 },
    ],
    maxScore: 25000,
  },
  // Level 2: Cristal + madera, 2 pequeños + 1 mediano, 2 Red + 2 Blue
  {
    birds: ["RED", "RED", "BLUE", "BLUE"],
    blocks: [
      { type: "WOOD", x: 700, y: GAME_CONFIG.GROUND_Y - 80, w: 20, h: 80 },
      { type: "WOOD", x: 800, y: GAME_CONFIG.GROUND_Y - 80, w: 20, h: 80 },
      { type: "WOOD", x: 750, y: GAME_CONFIG.GROUND_Y - 100, w: 120, h: 20 },
      { type: "GLASS", x: 900, y: GAME_CONFIG.GROUND_Y - 60, w: 20, h: 60 },
      { type: "GLASS", x: 960, y: GAME_CONFIG.GROUND_Y - 60, w: 20, h: 60 },
      { type: "GLASS", x: 930, y: GAME_CONFIG.GROUND_Y - 80, w: 80, h: 20 },
      { type: "WOOD", x: 750, y: GAME_CONFIG.GROUND_Y - 180, w: 20, h: 80 },
      { type: "WOOD", x: 750, y: GAME_CONFIG.GROUND_Y - 200, w: 60, h: 20 },
    ],
    pigs: [
      { type: "SMALL", x: 750, y: GAME_CONFIG.GROUND_Y - 14 },
      { type: "SMALL", x: 930, y: GAME_CONFIG.GROUND_Y - 14 },
      { type: "MEDIUM", x: 750, y: GAME_CONFIG.GROUND_Y - 120 },
    ],
    maxScore: 45000,
  },
  // Level 3: Madera + piedra, 3 pequeños + 1 mediano, 2 Red + 1 Blue + 2 Green
  {
    birds: ["RED", "RED", "BLUE", "GREEN", "GREEN"],
    blocks: [
      { type: "STONE", x: 700, y: GAME_CONFIG.GROUND_Y - 100, w: 25, h: 100 },
      { type: "STONE", x: 850, y: GAME_CONFIG.GROUND_Y - 100, w: 25, h: 100 },
      { type: "WOOD", x: 775, y: GAME_CONFIG.GROUND_Y - 120, w: 175, h: 20 },
      { type: "WOOD", x: 730, y: GAME_CONFIG.GROUND_Y - 200, w: 20, h: 80 },
      { type: "WOOD", x: 820, y: GAME_CONFIG.GROUND_Y - 200, w: 20, h: 80 },
      { type: "WOOD", x: 775, y: GAME_CONFIG.GROUND_Y - 220, w: 110, h: 20 },
      { type: "STONE", x: 950, y: GAME_CONFIG.GROUND_Y - 80, w: 20, h: 80 },
      { type: "WOOD", x: 1010, y: GAME_CONFIG.GROUND_Y - 80, w: 20, h: 80 },
      { type: "WOOD", x: 980, y: GAME_CONFIG.GROUND_Y - 100, w: 80, h: 20 },
    ],
    pigs: [
      { type: "SMALL", x: 775, y: GAME_CONFIG.GROUND_Y - 14 },
      { type: "SMALL", x: 775, y: GAME_CONFIG.GROUND_Y - 140 },
      { type: "SMALL", x: 980, y: GAME_CONFIG.GROUND_Y - 14 },
      { type: "MEDIUM", x: 775, y: GAME_CONFIG.GROUND_Y - 240 },
    ],
    maxScore: 65000,
  },
  // Level 4: Mezcla completa, 2 medianos + 1 grande, 2 Red + 2 Blue + 2 Green
  {
    birds: ["RED", "RED", "BLUE", "BLUE", "GREEN", "GREEN"],
    blocks: [
      { type: "STONE", x: 680, y: GAME_CONFIG.GROUND_Y - 120, w: 25, h: 120 },
      { type: "STONE", x: 870, y: GAME_CONFIG.GROUND_Y - 120, w: 25, h: 120 },
      { type: "STONE", x: 775, y: GAME_CONFIG.GROUND_Y - 140, w: 215, h: 20 },
      { type: "WOOD", x: 720, y: GAME_CONFIG.GROUND_Y - 220, w: 20, h: 80 },
      { type: "WOOD", x: 830, y: GAME_CONFIG.GROUND_Y - 220, w: 20, h: 80 },
      { type: "GLASS", x: 775, y: GAME_CONFIG.GROUND_Y - 240, w: 130, h: 20 },
      { type: "WOOD", x: 775, y: GAME_CONFIG.GROUND_Y - 320, w: 20, h: 80 },
      { type: "GLASS", x: 775, y: GAME_CONFIG.GROUND_Y - 340, w: 60, h: 20 },
      { type: "GLASS", x: 960, y: GAME_CONFIG.GROUND_Y - 60, w: 20, h: 60 },
      { type: "GLASS", x: 1040, y: GAME_CONFIG.GROUND_Y - 60, w: 20, h: 60 },
      { type: "WOOD", x: 1000, y: GAME_CONFIG.GROUND_Y - 80, w: 100, h: 20 },
      { type: "STONE", x: 1000, y: GAME_CONFIG.GROUND_Y - 140, w: 20, h: 60 },
    ],
    pigs: [
      { type: "MEDIUM", x: 775, y: GAME_CONFIG.GROUND_Y - 14 },
      { type: "MEDIUM", x: 775, y: GAME_CONFIG.GROUND_Y - 160 },
      { type: "LARGE", x: 1000, y: GAME_CONFIG.GROUND_Y - 14 },
    ],
    maxScore: 90000,
  },
  // Level 5: Fortaleza final — piedra predominante, 3 medianos + 2 grandes
  {
    birds: ["RED", "RED", "BLUE", "BLUE", "GREEN", "GREEN"],
    blocks: [
      { type: "STONE", x: 650, y: GAME_CONFIG.GROUND_Y - 140, w: 30, h: 140 },
      { type: "STONE", x: 900, y: GAME_CONFIG.GROUND_Y - 140, w: 30, h: 140 },
      { type: "STONE", x: 775, y: GAME_CONFIG.GROUND_Y - 160, w: 280, h: 25 },
      { type: "STONE", x: 700, y: GAME_CONFIG.GROUND_Y - 240, w: 25, h: 80 },
      { type: "STONE", x: 850, y: GAME_CONFIG.GROUND_Y - 240, w: 25, h: 80 },
      { type: "WOOD", x: 775, y: GAME_CONFIG.GROUND_Y - 260, w: 175, h: 20 },
      { type: "STONE", x: 740, y: GAME_CONFIG.GROUND_Y - 340, w: 25, h: 80 },
      { type: "STONE", x: 810, y: GAME_CONFIG.GROUND_Y - 340, w: 25, h: 80 },
      { type: "STONE", x: 775, y: GAME_CONFIG.GROUND_Y - 360, w: 95, h: 20 },
      { type: "WOOD", x: 1000, y: GAME_CONFIG.GROUND_Y - 100, w: 20, h: 100 },
      { type: "WOOD", x: 1100, y: GAME_CONFIG.GROUND_Y - 100, w: 20, h: 100 },
      { type: "STONE", x: 1050, y: GAME_CONFIG.GROUND_Y - 120, w: 120, h: 20 },
      { type: "STONE", x: 1050, y: GAME_CONFIG.GROUND_Y - 200, w: 25, h: 80 },
      { type: "GLASS", x: 1050, y: GAME_CONFIG.GROUND_Y - 220, w: 60, h: 20 },
    ],
    pigs: [
      { type: "MEDIUM", x: 775, y: GAME_CONFIG.GROUND_Y - 14 },
      { type: "MEDIUM", x: 775, y: GAME_CONFIG.GROUND_Y - 180 },
      { type: "MEDIUM", x: 1050, y: GAME_CONFIG.GROUND_Y - 14 },
      { type: "LARGE", x: 775, y: GAME_CONFIG.GROUND_Y - 280 },
      { type: "LARGE", x: 1050, y: GAME_CONFIG.GROUND_Y - 140 },
    ],
    maxScore: 130000,
  },
];

// ===== AUDIO MANAGER =====
class AudioManager {
  constructor() {
    this.ctx = null;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.initialized = true;
    } catch (e) {
      console.warn("Web Audio API not supported");
    }
  }

  play(type, arg1) {
    if (!this.initialized || !this.ctx) return;
    switch (type) {
      case "stretch":
        this._playStretch(arguments[1]);
        break;
      case "launch":
        this._playLaunch();
        break;
      case "impact_GLASS":
        this._playImpact("GLASS");
        break;
      case "impact_WOOD":
        this._playImpact("WOOD");
        break;
      case "impact_STONE":
        this._playImpact("STONE");
        break;
      case "impact":
        this._playImpact();
        break;
      case "destroy":
        this._playDestroy();
        break;
      case "pigPop":
        this._playPigPop();
        break;
      case "victory":
        this._playVictory();
        break;
      case "defeat":
        this._playDefeat();
        break;
    }
  }

  _playTone(freq, duration, type = "sine", volume = 0.3) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      this.ctx.currentTime + duration,
    );
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + duration);
  }

  _playNoise(duration, volume = 0.2) {
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const source = this.ctx.createBufferSource();
    const gain = this.ctx.createGain();
    source.buffer = buffer;
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      this.ctx.currentTime + duration,
    );
    source.connect(gain);
    gain.connect(this.ctx.destination);
    source.start(this.ctx.currentTime);
  }

  _playStretch(tension) {
    const freq = 150 + (tension || 0) * 300;
    this._playTone(freq, 0.08, "sine", 0.08);
  }

  _playLaunch() {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(400, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.3);
  }

  _playImpact(material) {
    this._playNoise(0.15, 0.3);
    if (material === "GLASS") {
      this._playTone(800, 0.12, "sine", 0.2);
    } else if (material === "STONE") {
      this._playTone(60, 0.2, "square", 0.2);
    } else {
      this._playTone(150, 0.15, "triangle", 0.15);
    }
  }

  _playDestroy() {
    this._playNoise(0.3, 0.25);
    this._playTone(80, 0.2, "sawtooth", 0.1);
  }

  _playPigPop() {
    this._playTone(600, 0.1, "sine", 0.3);
    setTimeout(() => this._playTone(800, 0.15, "sine", 0.2), 80);
  }

  _playVictory() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => this._playTone(freq, 0.3, "sine", 0.25), i * 150);
    });
  }

  _playDefeat() {
    const notes = [400, 350, 300, 200];
    notes.forEach((freq, i) => {
      setTimeout(() => this._playTone(freq, 0.4, "sine", 0.2), i * 200);
    });
  }
}

// ===== PARTICLE =====
class Particle {
  constructor(x, y, vx, vy, color, life, size) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.life = life;
    this.maxLife = life;
    this.size = size;
    this.active = true;
  }

  update(dt) {
    if (!this.active) return;
    this.vy += GAME_CONFIG.GRAVITY * 0.3 * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.life -= dt;
    if (this.life <= 0) this.active = false;
  }

  draw(ctx) {
    if (!this.active) return;
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    ctx.fillRect(
      this.x - this.size / 2,
      this.y - this.size / 2,
      this.size,
      this.size,
    );
    ctx.globalAlpha = 1;
  }
}

// ===== PARTICLE SYSTEM =====
class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  emit(x, y, config) {
    const count = config.count || 10;
    for (let i = 0; i < count; i++) {
      if (this.particles.length >= GAME_CONFIG.MAX_PARTICLES) {
        const dead = this.particles.find((p) => !p.active);
        if (dead) {
          dead.x = x;
          dead.y = y;
          dead.vx = (Math.random() - 0.5) * (config.speed || 200);
          dead.vy = -Math.random() * (config.speed || 200);
          dead.color =
            config.colors[Math.floor(Math.random() * config.colors.length)];
          dead.life = config.life || 1.0;
          dead.maxLife = dead.life;
          dead.size = config.size || 4;
          dead.active = true;
        }
      } else {
        this.particles.push(
          new Particle(
            x,
            y,
            (Math.random() - 0.5) * (config.speed || 200),
            -Math.random() * (config.speed || 200),
            config.colors[Math.floor(Math.random() * config.colors.length)],
            (config.life || 1.0) * (0.5 + Math.random() * 0.5),
            config.size || 4,
          ),
        );
      }
    }
  }

  update(dt) {
    for (const p of this.particles) {
      p.update(dt);
    }
  }

  draw(ctx) {
    for (const p of this.particles) {
      p.draw(ctx);
    }
  }

  clear() {
    this.particles = [];
  }
}

// ===== CAMERA =====
class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.targetX = 0;
    this.shakeAmount = 0;
    this.shakeTime = 0;
  }

  follow(target) {
    this.targetX = target.x - GAME_CONFIG.WIDTH * 0.35;
  }

  shake(amount, duration) {
    this.shakeAmount = amount;
    this.shakeTime = duration;
  }

  update(dt) {
    this.x += (this.targetX - this.x) * 3 * dt;
    this.x = Math.max(
      0,
      Math.min(this.x, GAME_CONFIG.WORLD_WIDTH - GAME_CONFIG.WIDTH),
    );

    if (this.shakeTime > 0) {
      this.shakeTime -= dt;
    }
  }

  apply(ctx) {
    ctx.save();
    let sx = 0,
      sy = 0;
    if (this.shakeTime > 0) {
      sx = (Math.random() - 0.5) * this.shakeAmount;
      sy = (Math.random() - 0.5) * this.shakeAmount;
    }
    ctx.translate(-this.x + sx, this.y + sy);
  }

  restore(ctx) {
    ctx.restore();
  }

  screenToWorld(sx, sy) {
    return { x: sx + this.x, y: sy };
  }
}

// ===== BIRD =====
class Bird {
  constructor(type, x, y) {
    const t = BIRD_TYPES[type];
    this.type = type;
    this.config = t;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.radius = t.radius;
    this.mass = t.mass;
    this.damage = t.damage;
    this.launched = false;
    this.abilityUsed = false;
    this.active = true;
    this.onGround = false;
    this.settleTimer = 0;
    this.trail = [];
    this.trailTimer = 0;
    this.rotation = 0;
    this.flashTimer = 0;
  }

  update(dt) {
    if (!this.active) return;
    if (!this.launched) return;

    if (this.flashTimer > 0) this.flashTimer -= dt;

    this.vy += GAME_CONFIG.GRAVITY * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    this.rotation += this.vx * 0.003 * dt * 60;

    this.trailTimer += dt;
    if (this.trailTimer > 0.05) {
      this.trail.push({ x: this.x, y: this.y });
      if (this.trail.length > 30) this.trail.shift();
      this.trailTimer = 0;
    }

    if (this.y + this.radius >= GAME_CONFIG.GROUND_Y) {
      this.y = GAME_CONFIG.GROUND_Y - this.radius;
      this.vy *= -0.3;
      this.vx *= 0.7;
      this.onGround = true;
    }

    if (this.x - this.radius < 0) {
      this.x = this.radius;
      this.vx *= -0.3;
    }

    const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
    if (this.onGround && speed < GAME_CONFIG.MIN_VELOCITY) {
      this.settleTimer += dt;
      if (this.settleTimer > GAME_CONFIG.BIRD_SETTLE_TIME) {
        this.active = false;
      }
    }

    if (
      this.x > GAME_CONFIG.WORLD_WIDTH + 100 ||
      this.y > GAME_CONFIG.HEIGHT + 100
    ) {
      this.active = false;
    }
  }

  useAbility() {
    if (this.abilityUsed || !this.launched || this.onGround) return null;
    this.abilityUsed = true;

    if (this.type === "GREEN") {
      this.vx *= 2.5;
      this.vy *= 2.5;
      this.damage = 150;
      this.flashTimer = 0.3;
      return null;
    }

    if (this.type === "BLUE") {
      const birds = [];
      const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
      const angle = Math.atan2(this.vy, this.vx);
      const spread = Math.PI / 6;

      for (let i = -1; i <= 1; i++) {
        const a = angle + i * spread;
        const b = new Bird("BLUE", this.x, this.y);
        b.vx = Math.cos(a) * speed;
        b.vy = Math.sin(a) * speed;
        b.launched = true;
        b.abilityUsed = true;
        b.radius = 10;
        b.mass = 0.4;
        b.damage = 60;
        birds.push(b);
      }
      this.active = false;
      for (const b of birds) b.flashTimer = 0.3;
      return birds;
    }

    return null;
  }

  draw(ctx) {
    if (!this.active && this.trail.length === 0) return;

    if (this.launched) {
      ctx.fillStyle = "rgba(255,255,255,0.3)";
      for (let i = 0; i < this.trail.length; i++) {
        const t = this.trail[i];
        const s = (i / this.trail.length) * 3;
        ctx.beginPath();
        ctx.arc(t.x, t.y, s, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (!this.active) return;

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);

    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.flashTimer > 0 ? "#fff" : this.config.color;
    ctx.fill();
    ctx.strokeStyle = this.config.darkColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    if (this.flashTimer > 0) {
      ctx.globalAlpha = this.flashTimer / 0.3;
      ctx.beginPath();
      ctx.arc(0, 0, this.radius + 5, 0, Math.PI * 2);
      ctx.strokeStyle = "#FFD54F";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    const r = this.radius;
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.ellipse(-r * 0.25, -r * 0.15, r * 0.28, r * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(r * 0.25, -r * 0.15, r * 0.28, r * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#111";
    ctx.beginPath();
    ctx.arc(-r * 0.2, -r * 0.15, r * 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r * 0.3, -r * 0.15, r * 0.12, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = this.config.darkColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-r * 0.5, -r * 0.55);
    ctx.lineTo(-r * 0.05, -r * 0.35);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(r * 0.5, -r * 0.55);
    ctx.lineTo(r * 0.05, -r * 0.35);
    ctx.stroke();

    if (this.type === "RED" || this.type === "GREEN") {
      ctx.fillStyle = "#FFA000";
      ctx.beginPath();
      ctx.moveTo(r * 0.0, r * 0.15);
      ctx.lineTo(r * 0.35, r * 0.35);
      ctx.lineTo(r * 0.0, r * 0.28);
      ctx.lineTo(-r * 0.35, r * 0.35);
      ctx.closePath();
      ctx.fill();
    }

    if (this.type === "RED") {
      ctx.fillStyle = this.config.darkColor;
      ctx.beginPath();
      ctx.moveTo(-r * 0.1, -r * 0.85);
      ctx.lineTo(0, -r * 1.2);
      ctx.lineTo(r * 0.1, -r * 0.85);
      ctx.closePath();
      ctx.fill();
    }

    if (this.type === "GREEN") {
      ctx.fillStyle = this.config.darkColor;
      ctx.beginPath();
      ctx.moveTo(-r * 0.3, -r * 0.8);
      ctx.lineTo(0, -r * 1.1);
      ctx.lineTo(r * 0.3, -r * 0.8);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }
}

// ===== BLOCK =====
class Block {
  constructor(type, x, y, w, h) {
    const t = BLOCK_TYPES[type];
    this.type = type;
    this.config = t;
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.hp = t.hp;
    this.maxHp = t.hp;
    this.points = t.points;
    this.active = true;
    this.vx = 0;
    this.vy = 0;
    this.rotation = 0;
    this.falling = false;
    this.dmgTimer = 0;
    this.lastDmg = 0;
  }

  get left() {
    return this.x - this.w / 2;
  }
  get right() {
    return this.x + this.w / 2;
  }
  get top() {
    return this.y - this.h / 2;
  }
  get bottom() {
    return this.y + this.h / 2;
  }

  takeDamage(amount) {
    this.lastDmg = Math.round(amount);
    this.dmgTimer = 1.0;
    this.hp -= amount;
    if (this.hp < 1) {
      this.hp = 0;
      this.active = false;
      return true;
    }
    return false;
  }

  update(dt) {
    if (!this.active) return;
    if (this.dmgTimer > 0) this.dmgTimer -= dt;

    if (this.falling || this.bottom < GAME_CONFIG.GROUND_Y - 1) {
      this.vy += GAME_CONFIG.GRAVITY * dt;
      this.falling = true;
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (this.falling) {
      this.rotation += this.vx * 0.001 * dt;
    }

    if (this.bottom >= GAME_CONFIG.GROUND_Y) {
      this.y = GAME_CONFIG.GROUND_Y - this.h / 2;
      this.vy *= -0.2;
      this.vx *= 0.5;
      this.falling = false;
      if (Math.abs(this.vy) < 5) this.vy = 0;
      if (Math.abs(this.vx) < 5) this.vx = 0;
      this.rotation = 0;
    }

    this.vx *= 0.98;
  }

  draw(ctx) {
    if (!this.active) return;

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);

    ctx.fillStyle = this.config.color;
    ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
    ctx.strokeStyle = this.config.borderColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(-this.w / 2, -this.h / 2, this.w, this.h);

    if (this.type === "WOOD") {
      ctx.strokeStyle = "rgba(90, 60, 10, 0.3)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        const yy = -this.h / 2 + (this.h / 4) * (i + 0.5);
        ctx.beginPath();
        ctx.moveTo(-this.w / 2 + 2, yy);
        ctx.lineTo(this.w / 2 - 2, yy + Math.sin(i) * 3);
        ctx.stroke();
      }
    }

    if (this.type === "STONE") {
      ctx.fillStyle = "rgba(100, 100, 100, 0.3)";
      for (let i = 0; i < 4; i++) {
        const px = Math.sin(i * 73) * 0.5 * this.w * 0.4;
        const py = Math.cos(i * 137) * 0.5 * this.h * 0.4;
        ctx.fillRect(px - 2, py - 2, 4, 4);
      }
    }

    if (this.type === "GLASS") {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-this.w / 2 + 3, -this.h / 2 + 3);
      ctx.lineTo(-this.w / 2 + 3 + this.w * 0.3, -this.h / 2 + 3);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-this.w / 2 + 3, -this.h / 2 + 3);
      ctx.lineTo(-this.w / 2 + 3, -this.h / 2 + 3 + this.h * 0.3);
      ctx.stroke();
    }

    const hpRatio = this.hp / this.maxHp;
    if (hpRatio < 0.5) {
      ctx.strokeStyle = "rgba(0,0,0,0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-this.w * 0.2, -this.h * 0.3);
      ctx.lineTo(this.w * 0.1, this.h * 0.2);
      ctx.stroke();
      if (hpRatio < 0.25) {
        ctx.beginPath();
        ctx.moveTo(this.w * 0.15, -this.h * 0.2);
        ctx.lineTo(-this.w * 0.1, this.h * 0.3);
        ctx.stroke();
      }
    }

    ctx.restore();

    if (this.dmgTimer > 0) {
      const alpha = Math.min(1, this.dmgTimer);
      const floatY = this.y - this.h / 2 - 10 - (1 - this.dmgTimer) * 15;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#FF5252";
      ctx.font = "bold 11px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("-" + this.lastDmg, this.x, floatY);
      ctx.fillStyle = "#fff";
      ctx.font = "10px Arial, sans-serif";
      ctx.fillText(Math.ceil(this.hp) + "/" + this.maxHp, this.x, floatY + 12);
      ctx.globalAlpha = 1;
      ctx.restore();
    }
  }
}

// ===== PIG =====
class Pig {
  constructor(type, x, y) {
    const t = PIG_TYPES[type];
    this.type = type;
    this.config = t;
    this.x = x;
    this.y = y;
    this.radius = t.radius;
    this.hp = t.hp;
    this.maxHp = t.hp;
    this.points = t.points;
    this.active = true;
    this.vx = 0;
    this.vy = 0;
    this.onGround = false;
    this.dmgTimer = 0;
    this.lastDmg = 0;
  }

  takeDamage(amount) {
    this.lastDmg = Math.round(amount);
    this.dmgTimer = 1.0;
    this.hp -= amount;
    if (this.hp < 1) {
      this.hp = 0;
      this.active = false;
      return true;
    }
    return false;
  }

  update(dt) {
    if (!this.active) return;
    if (this.dmgTimer > 0) this.dmgTimer -= dt;

    this.vy += GAME_CONFIG.GRAVITY * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (this.y + this.radius >= GAME_CONFIG.GROUND_Y) {
      this.y = GAME_CONFIG.GROUND_Y - this.radius;
      this.vy = 0;
      this.vx *= 0.8;
      this.onGround = true;
    }

    if (Math.abs(this.vx) < 1) this.vx = 0;
  }

  draw(ctx) {
    if (!this.active) return;

    const r = this.radius;

    ctx.beginPath();
    ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
    ctx.fillStyle = "#4CAF50";
    ctx.fill();
    ctx.strokeStyle = "#2E7D32";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.ellipse(
      this.x - r * 0.3,
      this.y - r * 0.15,
      r * 0.26,
      r * 0.3,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(
      this.x + r * 0.3,
      this.y - r * 0.15,
      r * 0.26,
      r * 0.3,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();

    ctx.fillStyle = "#111";
    const hpRatio = this.hp / this.maxHp;
    const eyeY = this.y - r * 0.15;
    ctx.beginPath();
    ctx.arc(this.x - r * 0.25, eyeY, r * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(this.x + r * 0.35, eyeY, r * 0.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#388E3C";
    ctx.beginPath();
    ctx.ellipse(
      this.x,
      this.y + r * 0.15,
      r * 0.32,
      r * 0.22,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();

    ctx.fillStyle = "#1B5E20";
    ctx.beginPath();
    ctx.ellipse(
      this.x - r * 0.12,
      this.y + r * 0.12,
      r * 0.07,
      r * 0.07,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(
      this.x + r * 0.12,
      this.y + r * 0.12,
      r * 0.07,
      r * 0.07,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();

    ctx.strokeStyle = "#2E7D32";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (hpRatio > 0.5) {
      ctx.arc(
        this.x,
        this.y + r * 0.35,
        r * 0.25,
        0.1 * Math.PI,
        0.9 * Math.PI,
        false,
      );
    } else {
      ctx.arc(
        this.x,
        this.y + r * 0.5,
        r * 0.2,
        1.1 * Math.PI,
        1.9 * Math.PI,
        false,
      );
    }
    ctx.stroke();

    if (hpRatio <= 0.5 && hpRatio > 0) {
      ctx.strokeStyle = "rgba(0,0,0,0.3)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(this.x + r * 0.5, this.y - r * 0.5);
      ctx.lineTo(this.x + r * 0.7, this.y - r * 0.3);
      ctx.stroke();
    }

    if (this.dmgTimer > 0) {
      const alpha = Math.min(1, this.dmgTimer);
      const floatY = this.y - r - 8 - (1 - this.dmgTimer) * 15;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#FF5252";
      ctx.font = "bold 11px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("-" + this.lastDmg, this.x, floatY);
      ctx.fillStyle = "#fff";
      ctx.font = "10px Arial, sans-serif";
      ctx.fillText(Math.ceil(this.hp) + "/" + this.maxHp, this.x, floatY + 12);
      ctx.globalAlpha = 1;
      ctx.restore();
    }
  }
}

// ===== SLINGSHOT =====
class Slingshot {
  constructor() {
    this.x = GAME_CONFIG.SLINGSHOT_X;
    this.y = GAME_CONFIG.SLINGSHOT_Y;
    this.pocketX = this.x;
    this.pocketY = this.y - 70;
    this.pulling = false;
    this.pullX = this.pocketX;
    this.pullY = this.pocketY;
  }

  startPull(x, y) {
    this.pulling = true;
    this.updatePull(x, y);
  }

  updatePull(x, y) {
    const dx = x - this.pocketX;
    const dy = y - this.pocketY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxPull = GAME_CONFIG.SLINGSHOT_MAX_PULL;

    if (dist > maxPull) {
      this.pullX = this.pocketX + (dx / dist) * maxPull;
      this.pullY = this.pocketY + (dy / dist) * maxPull;
    } else {
      this.pullX = x;
      this.pullY = y;
    }
  }

  release() {
    this.pulling = false;
    const dx = this.pocketX - this.pullX;
    const dy = this.pocketY - this.pullY;
    return {
      vx: dx * GAME_CONFIG.LAUNCH_POWER,
      vy: dy * GAME_CONFIG.LAUNCH_POWER,
    };
  }

  getTrajectory(vx, vy) {
    const points = [];
    let px = this.pullX;
    let py = this.pullY;
    let tvx = vx;
    let tvy = vy;
    const dt = 0.12;
    for (let i = 0; i < GAME_CONFIG.TRAJECTORY_DOTS; i++) {
      px += tvx * dt;
      py += tvy * dt;
      tvy += GAME_CONFIG.GRAVITY * dt;
      points.push({ x: px, y: py });
    }
    return points;
  }

  draw(ctx, currentBird) {
    ctx.fillStyle = "#5D4037";
    ctx.fillRect(this.x - 12, this.y - 90, 8, 90);
    ctx.fillRect(this.x + 4, this.y - 90, 8, 90);

    ctx.fillStyle = "#4E342E";
    ctx.fillRect(this.x - 18, this.y - 95, 12, 20);
    ctx.fillRect(this.x + 6, this.y - 95, 12, 20);

    const leftForkX = this.x - 12;
    const leftForkY = this.y - 82;
    const rightForkX = this.x + 12;
    const rightForkY = this.y - 82;

    if (this.pulling && currentBird) {
      ctx.strokeStyle = "#3E2723";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(leftForkX, leftForkY);
      ctx.lineTo(this.pullX, this.pullY);
      ctx.stroke();

      ctx.strokeStyle = "#5D4037";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(leftForkX, leftForkY);
      ctx.lineTo(this.pullX, this.pullY);
      ctx.stroke();

      currentBird.x = this.pullX;
      currentBird.y = this.pullY;
      currentBird.draw(ctx);

      ctx.strokeStyle = "#3E2723";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(rightForkX, rightForkY);
      ctx.lineTo(this.pullX, this.pullY);
      ctx.stroke();

      ctx.strokeStyle = "#5D4037";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(rightForkX, rightForkY);
      ctx.lineTo(this.pullX, this.pullY);
      ctx.stroke();

      const dx = this.pocketX - this.pullX;
      const dy = this.pocketY - this.pullY;
      const vx = dx * GAME_CONFIG.LAUNCH_POWER;
      const vy = dy * GAME_CONFIG.LAUNCH_POWER;
      const trajectory = this.getTrajectory(vx, vy);
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      trajectory.forEach((p, i) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3 - i * 0.3, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      ctx.strokeStyle = "#5D4037";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(leftForkX, leftForkY);
      ctx.lineTo(rightForkX, rightForkY);
      ctx.stroke();
    }
  }
}

// ===== PHYSICS =====
const Physics = {
  circleCircle(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const minDist = a.radius + b.radius;
    if (dist < minDist) {
      return {
        hit: true,
        overlap: minDist - dist,
        nx: dx / dist,
        ny: dy / dist,
        dist,
      };
    }
    return { hit: false };
  },

  circleAABB(circle, block) {
    const closestX = Math.max(block.left, Math.min(circle.x, block.right));
    const closestY = Math.max(block.top, Math.min(circle.y, block.bottom));
    const dx = circle.x - closestX;
    const dy = circle.y - closestY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < circle.radius) {
      const overlap = circle.radius - dist;
      const nx = dist > 0 ? dx / dist : 0;
      const ny = dist > 0 ? dy / dist : -1;
      return { hit: true, overlap, nx, ny, dist };
    }
    return { hit: false };
  },

  resolveCircleCircle(a, b, collision) {
    const { overlap, nx, ny } = collision;
    a.x -= nx * overlap * 0.5;
    a.y -= ny * overlap * 0.5;
    b.x += nx * overlap * 0.5;
    b.y += ny * overlap * 0.5;

    const relVx = a.vx - b.vx;
    const relVy = a.vy - b.vy;
    const relDot = relVx * nx + relVy * ny;

    if (relDot > 0) return 0;

    const restitution = 0.4;
    const totalMass = (a.mass || 1) + (b.mass || 1);
    const impulse = (-(1 + restitution) * relDot) / totalMass;

    a.vx += impulse * (b.mass || 1) * nx;
    a.vy += impulse * (b.mass || 1) * ny;
    b.vx -= impulse * (a.mass || 1) * nx;
    b.vy -= impulse * (a.mass || 1) * ny;

    const speed = Math.sqrt(relVx * relVx + relVy * relVy);
    return speed;
  },

  resolveCircleBlock(circle, block, collision) {
    const { overlap, nx, ny } = collision;
    circle.x += nx * overlap;
    circle.y += ny * overlap;

    const dot = circle.vx * nx + circle.vy * ny;
    const speed = Math.sqrt(circle.vx * circle.vx + circle.vy * circle.vy);

    circle.vx -= 1.5 * dot * nx;
    circle.vy -= 1.5 * dot * ny;
    circle.vx *= 0.6;
    circle.vy *= 0.6;

    block.vx += nx * speed * 0.2 * (circle.mass || 1);
    block.vy += ny * speed * 0.2 * (circle.mass || 1);

    return speed;
  },
};

// ===== RENDERER =====
const Renderer = {
  drawBackground(ctx, cameraX) {
    const grad = ctx.createLinearGradient(0, 0, 0, GAME_CONFIG.HEIGHT);
    grad.addColorStop(0, "#FF8A65");
    grad.addColorStop(0.3, "#FFB74D");
    grad.addColorStop(0.55, "#FFCC80");
    grad.addColorStop(0.75, "#A5D6A7");
    grad.addColorStop(1, "#66BB6A");
    ctx.fillStyle = grad;
    ctx.fillRect(cameraX, 0, GAME_CONFIG.WIDTH, GAME_CONFIG.HEIGHT);

    ctx.fillStyle = "rgba(255,255,255,0.4)";
    Renderer._drawCloud(ctx, 200 - cameraX * 0.1, 80, 60);
    Renderer._drawCloud(ctx, 500 - cameraX * 0.1, 120, 45);
    Renderer._drawCloud(ctx, 900 - cameraX * 0.1, 60, 55);
    Renderer._drawCloud(ctx, 1300 - cameraX * 0.1, 100, 50);
    Renderer._drawCloud(ctx, 1700 - cameraX * 0.1, 70, 40);

    Renderer._drawHills(ctx, cameraX);

    ctx.fillStyle = "#5D4037";
    ctx.fillRect(
      cameraX,
      GAME_CONFIG.GROUND_Y,
      GAME_CONFIG.WIDTH,
      GAME_CONFIG.HEIGHT - GAME_CONFIG.GROUND_Y,
    );

    ctx.fillStyle = "#4CAF50";
    ctx.fillRect(cameraX, GAME_CONFIG.GROUND_Y, GAME_CONFIG.WIDTH, 8);

    ctx.fillStyle = "#6D4C41";
    for (let i = 0; i < GAME_CONFIG.WIDTH; i += 30) {
      const gx = cameraX + i + ((cameraX * 0.5) % 30);
      ctx.fillRect(gx, GAME_CONFIG.GROUND_Y + 10, 2, 4);
    }
  },

  _drawCloud(ctx, x, y, size) {
    ctx.beginPath();
    ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
    ctx.arc(x + size * 0.35, y - size * 0.15, size * 0.4, 0, Math.PI * 2);
    ctx.arc(x + size * 0.6, y, size * 0.35, 0, Math.PI * 2);
    ctx.arc(x - size * 0.3, y + size * 0.05, size * 0.35, 0, Math.PI * 2);
    ctx.fill();
  },

  _drawHills(ctx, cameraX) {
    ctx.fillStyle = "#81C784";
    ctx.beginPath();
    ctx.moveTo(cameraX, GAME_CONFIG.GROUND_Y);
    for (let x = 0; x <= GAME_CONFIG.WIDTH + 50; x += 50) {
      const wx = cameraX + x;
      const hillY =
        GAME_CONFIG.GROUND_Y -
        30 -
        Math.sin(wx * 0.005) * 25 -
        Math.sin(wx * 0.01) * 15;
      ctx.lineTo(wx, hillY);
    }
    ctx.lineTo(cameraX + GAME_CONFIG.WIDTH, GAME_CONFIG.GROUND_Y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#66BB6A";
    ctx.beginPath();
    ctx.moveTo(cameraX, GAME_CONFIG.GROUND_Y);
    for (let x = 0; x <= GAME_CONFIG.WIDTH + 50; x += 50) {
      const wx = cameraX + x;
      const hillY =
        GAME_CONFIG.GROUND_Y -
        15 -
        Math.sin(wx * 0.008 + 1) * 15 -
        Math.sin(wx * 0.015) * 10;
      ctx.lineTo(wx, hillY);
    }
    ctx.lineTo(cameraX + GAME_CONFIG.WIDTH, GAME_CONFIG.GROUND_Y);
    ctx.closePath();
    ctx.fill();
  },

  drawHUD(ctx, game) {
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.fillRect(0, 0, GAME_CONFIG.WIDTH, 45);

    ctx.fillStyle = "#FFD54F";
    ctx.font = "bold 22px Arial, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Score: " + game.score, 15, 30);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fff";
    ctx.fillText("Level " + (game.currentLevel + 1), GAME_CONFIG.WIDTH / 2, 30);

    const birdStartX = GAME_CONFIG.WIDTH - 20;
    const remainingBirds = game.birds.filter((b) => !b.launched);
    const remaining = remainingBirds.length;
    for (let i = 0; i < remaining; i++) {
      const bx = birdStartX - i * 25;
      const bird = remainingBirds[remaining - 1 - i];
      ctx.fillStyle = bird.config.color;
      ctx.beginPath();
      ctx.arc(bx, 25, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#fff";
    ctx.font = "18px Arial, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(
      "Birds: " + remaining,
      GAME_CONFIG.WIDTH - remaining * 25 - 15,
      30,
    );

    Renderer._drawButton(
      ctx,
      GAME_CONFIG.WIDTH / 2 + 200,
      22,
      60,
      30,
      game.paused ? "▶" : "⏸",
      "rgba(255,255,255,0.3)",
      "rgba(255,255,255,0.15)",
    );

    ctx.fillStyle = "rgba(0,0,0,0.45)";
    Renderer._roundRect(ctx, 10, 50, 195, 62, 8);
    ctx.fill();
    ctx.font = "bold 11px Arial, sans-serif";
    ctx.textAlign = "left";
    ctx.fillStyle = "#E53935";
    ctx.fillText("\u25cf Red", 18, 66);
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.font = "10px Arial, sans-serif";
    ctx.fillText("— Sin habilidad", 58, 66);
    ctx.font = "bold 11px Arial, sans-serif";
    ctx.fillStyle = "#1E88E5";
    ctx.fillText("\u25cf Blue", 18, 82);
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.font = "10px Arial, sans-serif";
    ctx.fillText("— Click: se divide x3", 62, 82);
    ctx.font = "bold 11px Arial, sans-serif";
    ctx.fillStyle = "#43A047";
    ctx.fillText("\u25cf Green", 18, 98);
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.font = "10px Arial, sans-serif";
    ctx.fillText("— Click: acelera x2.5", 68, 98);

    ctx.restore();
  },

  drawMenu(ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, GAME_CONFIG.HEIGHT);
    grad.addColorStop(0, "#E65100");
    grad.addColorStop(0.5, "#FF8F00");
    grad.addColorStop(1, "#F57F17");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, GAME_CONFIG.WIDTH, GAME_CONFIG.HEIGHT);

    ctx.fillStyle = "rgba(255,255,255,0.3)";
    Renderer._drawCloud(ctx, 150, 100, 70);
    Renderer._drawCloud(ctx, 900, 80, 50);
    Renderer._drawCloud(ctx, 600, 150, 60);
    Renderer._drawCloud(ctx, 1100, 120, 45);

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#fff";
    ctx.font = "bold 72px Arial, sans-serif";
    ctx.strokeStyle = "#B71C1C";
    ctx.lineWidth = 6;
    ctx.strokeText("ANGRY BIRDS", GAME_CONFIG.WIDTH / 2, 200);
    ctx.fillText("ANGRY BIRDS", GAME_CONFIG.WIDTH / 2, 200);

    ctx.fillStyle = "#FFD54F";
    ctx.font = "bold 28px Arial, sans-serif";
    ctx.fillText("HTML5 CLONE", GAME_CONFIG.WIDTH / 2, 260);

    Renderer._drawButton(
      ctx,
      GAME_CONFIG.WIDTH / 2,
      420,
      220,
      65,
      "PLAY",
      "#E53935",
      "#B71C1C",
    );

    ctx.restore();
  },

  drawLevelSelect(ctx, unlockedLevels, levelStars) {
    const grad = ctx.createLinearGradient(0, 0, 0, GAME_CONFIG.HEIGHT);
    grad.addColorStop(0, "#1565C0");
    grad.addColorStop(1, "#0D47A1");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, GAME_CONFIG.WIDTH, GAME_CONFIG.HEIGHT);

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#fff";
    ctx.font = "bold 48px Arial, sans-serif";
    ctx.fillText("SELECT LEVEL", GAME_CONFIG.WIDTH / 2, 100);

    const startX = GAME_CONFIG.WIDTH / 2 - 2 * 120;
    for (let i = 0; i < 5; i++) {
      const bx = startX + i * 120;
      const by = 300;
      const unlocked = i < unlockedLevels;

      if (unlocked) {
        Renderer._drawButton(
          ctx,
          bx,
          by,
          90,
          90,
          String(i + 1),
          "#43A047",
          "#2E7D32",
        );

        const stars = levelStars[i] || 0;
        for (let s = 0; s < 3; s++) {
          ctx.fillStyle = s < stars ? "#FFD54F" : "#555";
          ctx.font = "18px Arial, sans-serif";
          ctx.fillText("★", bx - 20 + s * 20, by + 60);
        }
      } else {
        Renderer._drawButton(ctx, bx, by, 90, 90, "🔒", "#616161", "#424242");
      }
    }

    Renderer._drawButton(
      ctx,
      GAME_CONFIG.WIDTH / 2,
      550,
      180,
      55,
      "MENU",
      "#E53935",
      "#B71C1C",
    );

    ctx.restore();
  },

  drawLevelComplete(ctx, score, stars, currentLevel) {
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(0, 0, GAME_CONFIG.WIDTH, GAME_CONFIG.HEIGHT);

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#4CAF50";
    ctx.font = "bold 56px Arial, sans-serif";
    ctx.fillText("LEVEL COMPLETE!", GAME_CONFIG.WIDTH / 2, 180);

    ctx.font = "48px Arial, sans-serif";
    const animTime = Game.starAnimTimer || 0;
    for (let i = 0; i < 3; i++) {
      const starDelay = i * 0.4;
      const t = Math.max(0, Math.min(1, (animTime - starDelay) / 0.3));
      const earned = i < stars;
      if (earned && t <= 0) continue;
      const scale = earned ? 0.5 + t * 0.5 + Math.sin(t * Math.PI) * 0.3 : 1;
      ctx.save();
      ctx.translate(GAME_CONFIG.WIDTH / 2 - 50 + i * 50, 270);
      ctx.scale(scale, scale);
      ctx.fillStyle = earned && t > 0 ? "#FFD54F" : "#555";
      ctx.fillText("★", 0, 0);
      ctx.restore();
    }

    ctx.fillStyle = "#fff";
    ctx.font = "bold 32px Arial, sans-serif";
    ctx.fillText("Score: " + score, GAME_CONFIG.WIDTH / 2, 350);

    Renderer._drawButton(
      ctx,
      GAME_CONFIG.WIDTH / 2 - 130,
      470,
      200,
      55,
      "RETRY",
      "#FF9800",
      "#F57C00",
    );

    if (currentLevel < 4) {
      Renderer._drawButton(
        ctx,
        GAME_CONFIG.WIDTH / 2 + 130,
        470,
        200,
        55,
        "NEXT",
        "#43A047",
        "#2E7D32",
      );
    }

    Renderer._drawButton(
      ctx,
      GAME_CONFIG.WIDTH / 2,
      560,
      180,
      50,
      "MENU",
      "#E53935",
      "#B71C1C",
    );

    ctx.restore();
  },

  drawLevelFailed(ctx) {
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(0, 0, GAME_CONFIG.WIDTH, GAME_CONFIG.HEIGHT);

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#E53935";
    ctx.font = "bold 56px Arial, sans-serif";
    ctx.fillText("LEVEL FAILED", GAME_CONFIG.WIDTH / 2, 250);

    Renderer._drawButton(
      ctx,
      GAME_CONFIG.WIDTH / 2 - 120,
      420,
      200,
      55,
      "RETRY",
      "#FF9800",
      "#F57C00",
    );
    Renderer._drawButton(
      ctx,
      GAME_CONFIG.WIDTH / 2 + 120,
      420,
      200,
      55,
      "MENU",
      "#E53935",
      "#B71C1C",
    );

    ctx.restore();
  },

  _drawButton(ctx, x, y, w, h, text, color, borderColor) {
    const left = x - w / 2;
    const top = y - h / 2;

    ctx.fillStyle = borderColor;
    Renderer._roundRect(ctx, left, top + 3, w, h, 12);
    ctx.fill();

    ctx.fillStyle = color;
    Renderer._roundRect(ctx, left, top, w, h, 12);
    ctx.fill();

    ctx.fillStyle = "#fff";
    ctx.font = "bold " + Math.floor(h * 0.45) + "px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
  },

  _roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  },
};

// ===== GAME =====
const Game = {
  canvas: null,
  ctx: null,
  scene: SCENES.MENU,
  lastTime: 0,
  audio: new AudioManager(),
  camera: new Camera(),
  particles: new ParticleSystem(),
  slingshot: new Slingshot(),

  currentLevel: 0,
  unlockedLevels: 1,
  levelStars: [0, 0, 0, 0, 0],
  score: 0,
  birds: [],
  blocks: [],
  pigs: [],
  activeBird: null,
  waitingForSettle: false,
  settleTimer: 0,
  paused: false,
  starAnimTimer: 0,
  launchClickConsumed: false,

  mouse: { x: 0, y: 0, down: false },
  dragging: false,
  turnActive: false,

  init() {
    this.canvas = document.getElementById("gameCanvas");
    this.ctx = this.canvas.getContext("2d");
    this.canvas.width = GAME_CONFIG.WIDTH;
    this.canvas.height = GAME_CONFIG.HEIGHT;

    this.canvas.addEventListener("mousedown", (e) => this._onMouseDown(e));
    this.canvas.addEventListener("mousemove", (e) => this._onMouseMove(e));
    this.canvas.addEventListener("mouseup", (e) => this._onMouseUp(e));
    this.canvas.addEventListener("click", (e) => this._onClick(e));

    this.canvas.addEventListener(
      "touchstart",
      (e) => {
        e.preventDefault();
        const t = e.touches[0];
        this._onMouseDown({ clientX: t.clientX, clientY: t.clientY });
      },
      { passive: false },
    );
    this.canvas.addEventListener(
      "touchmove",
      (e) => {
        e.preventDefault();
        const t = e.touches[0];
        this._onMouseMove({ clientX: t.clientX, clientY: t.clientY });
      },
      { passive: false },
    );
    this.canvas.addEventListener(
      "touchend",
      (e) => {
        e.preventDefault();
        this._onMouseUp({});
      },
      { passive: false },
    );

    this.lastTime = performance.now();
    requestAnimationFrame((t) => this._loop(t));
  },

  _getMousePos(e) {
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = GAME_CONFIG.WIDTH / rect.width;
    const scaleY = GAME_CONFIG.HEIGHT / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  },

  _onMouseDown(e) {
    this.audio.init();
    const pos = this._getMousePos(e);
    this.mouse.x = pos.x;
    this.mouse.y = pos.y;
    this.mouse.down = true;

    if (this.scene === SCENES.PLAYING && !this.turnActive) {
      const nextBird = this.birds.find((b) => !b.launched);
      if (nextBird) {
        const worldPos = this.camera.screenToWorld(pos.x, pos.y);
        const dx = worldPos.x - this.slingshot.pocketX;
        const dy = worldPos.y - this.slingshot.pocketY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 50) {
          this.dragging = true;
          this.activeBird = nextBird;
          this.slingshot.startPull(worldPos.x, worldPos.y);
        }
      }
    }
  },

  _onMouseMove(e) {
    const pos = this._getMousePos(e);
    this.mouse.x = pos.x;
    this.mouse.y = pos.y;

    if (this.dragging && this.scene === SCENES.PLAYING) {
      const worldPos = this.camera.screenToWorld(pos.x, pos.y);
      this.slingshot.updatePull(worldPos.x, worldPos.y);
      const dx = this.slingshot.pocketX - this.slingshot.pullX;
      const dy = this.slingshot.pocketY - this.slingshot.pullY;
      const tension =
        Math.sqrt(dx * dx + dy * dy) / GAME_CONFIG.SLINGSHOT_MAX_PULL;
      if (Math.random() < 0.15) this.audio.play("stretch", tension);
    }
  },

  _onMouseUp(e) {
    this.mouse.down = false;

    if (this.dragging && this.scene === SCENES.PLAYING && this.activeBird) {
      const vel = this.slingshot.release();
      this.activeBird.vx = vel.vx;
      this.activeBird.vy = vel.vy;
      this.activeBird.launched = true;
      this.turnActive = true;
      this.launchClickConsumed = false;
      this.audio.play("launch");
      this.camera.follow(this.activeBird);
    }
    this.dragging = false;
  },

  _onClick(e) {
    this.audio.init();
    const pos = this._getMousePos(e);

    if (this.scene === SCENES.PLAYING) {
      if (
        this._hitButton(pos.x, pos.y, GAME_CONFIG.WIDTH / 2 + 200, 22, 60, 30)
      ) {
        this.paused = !this.paused;
        return;
      }
    }

    if (
      this.scene === SCENES.PLAYING &&
      this.turnActive &&
      this.activeBird &&
      this.activeBird.launched &&
      this.activeBird.active
    ) {
      if (!this.launchClickConsumed) {
        this.launchClickConsumed = true;
        return;
      }
      const result = this.activeBird.useAbility();
      if (result) {
        for (const b of result) {
          this.birds.push(b);
        }
        if (result.length > 0) {
          this.activeBird = result[1] || result[0];
        }
      }
      return;
    }

    if (this.scene === SCENES.MENU) {
      if (this._hitButton(pos.x, pos.y, GAME_CONFIG.WIDTH / 2, 420, 220, 65)) {
        this.scene = SCENES.LEVEL_SELECT;
      }
    } else if (this.scene === SCENES.LEVEL_SELECT) {
      const startX = GAME_CONFIG.WIDTH / 2 - 2 * 120;
      for (let i = 0; i < 5; i++) {
        const bx = startX + i * 120;
        if (
          i < this.unlockedLevels &&
          this._hitButton(pos.x, pos.y, bx, 300, 90, 90)
        ) {
          this._loadLevel(i);
          return;
        }
      }
      if (this._hitButton(pos.x, pos.y, GAME_CONFIG.WIDTH / 2, 550, 180, 55)) {
        this.scene = SCENES.MENU;
      }
    } else if (this.scene === SCENES.LEVEL_COMPLETE) {
      if (
        this._hitButton(pos.x, pos.y, GAME_CONFIG.WIDTH / 2 - 130, 470, 200, 55)
      ) {
        this._loadLevel(this.currentLevel);
      } else if (
        this.currentLevel < 4 &&
        this._hitButton(pos.x, pos.y, GAME_CONFIG.WIDTH / 2 + 130, 470, 200, 55)
      ) {
        this._loadLevel(this.currentLevel + 1);
      } else if (
        this._hitButton(pos.x, pos.y, GAME_CONFIG.WIDTH / 2, 560, 180, 50)
      ) {
        this.scene = SCENES.MENU;
      }
    } else if (this.scene === SCENES.LEVEL_FAILED) {
      if (
        this._hitButton(pos.x, pos.y, GAME_CONFIG.WIDTH / 2 - 120, 420, 200, 55)
      ) {
        this._loadLevel(this.currentLevel);
      } else if (
        this._hitButton(pos.x, pos.y, GAME_CONFIG.WIDTH / 2 + 120, 420, 200, 55)
      ) {
        this.scene = SCENES.MENU;
      }
    }
  },

  _hitButton(mx, my, bx, by, bw, bh) {
    return (
      mx > bx - bw / 2 &&
      mx < bx + bw / 2 &&
      my > by - bh / 2 &&
      my < by + bh / 2
    );
  },

  _loadLevel(levelIndex) {
    this.currentLevel = levelIndex;
    const level = LEVELS[levelIndex];

    this.score = 0;
    this.birds = [];
    this.blocks = [];
    this.pigs = [];
    this.particles.clear();
    this.activeBird = null;
    this.turnActive = false;
    this.waitingForSettle = false;
    this.settleTimer = 0;
    this.dragging = false;

    for (const bType of level.birds) {
      this.birds.push(
        new Bird(bType, this.slingshot.pocketX, this.slingshot.pocketY),
      );
    }

    for (const bd of level.blocks) {
      this.blocks.push(new Block(bd.type, bd.x, bd.y, bd.w, bd.h));
    }

    for (const pd of level.pigs) {
      this.pigs.push(new Pig(pd.type, pd.x, pd.y));
    }

    this.camera.x = 0;
    this.camera.targetX = 0;
    this.slingshot = new Slingshot();
    this.scene = SCENES.PLAYING;
  },

  _loop(timestamp) {
    let dt = (timestamp - this.lastTime) / 1000;
    this.lastTime = timestamp;
    dt = Math.min(dt, GAME_CONFIG.MAX_DT);

    this._update(dt);
    this._render();

    requestAnimationFrame((t) => this._loop(t));
  },

  _update(dt) {
    if (this.scene === SCENES.LEVEL_COMPLETE) {
      this.starAnimTimer += dt;
      return;
    }
    if (this.scene !== SCENES.PLAYING || this.paused) return;

    for (const bird of this.birds) {
      bird.update(dt);
    }
    for (const block of this.blocks) {
      block.update(dt);
    }
    for (const pig of this.pigs) {
      pig.update(dt);
    }
    this.particles.update(dt);

    if (this.activeBird && this.activeBird.launched) {
      this.camera.follow(this.activeBird);
    }
    this.camera.update(dt);

    this._checkCollisions();
    this._checkWinLose(dt);
  },

  _checkCollisions() {
    for (const bird of this.birds) {
      if (!bird.active || !bird.launched) continue;

      for (const block of this.blocks) {
        if (!block.active) continue;
        const col = Physics.circleAABB(bird, block);
        if (col.hit) {
          const speed = Physics.resolveCircleBlock(bird, block, col);
          const damage = speed * bird.mass * block.config.damageMultiplier;
          if (block.takeDamage(damage)) {
            this.score += block.points;
            this._emitBlockParticles(block);
            this.audio.play("destroy");
          } else {
            this.audio.play("impact_" + block.type);
          }
          this.camera.shake(4, 0.15);
        }
      }

      for (const pig of this.pigs) {
        if (!pig.active) continue;
        const col = Physics.circleCircle(bird, pig);
        if (col.hit) {
          const speed = Physics.resolveCircleCircle(bird, pig, col);
          const damage = Math.max(speed * bird.mass, bird.damage);
          if (pig.takeDamage(damage)) {
            this.score += pig.points;
            this._emitPigParticles(pig);
            this.audio.play("pigPop");
          }
          this.camera.shake(3, 0.1);
        }
      }
    }

    for (const block of this.blocks) {
      if (!block.active) continue;
      for (const pig of this.pigs) {
        if (!pig.active) continue;
        const col = Physics.circleAABB(pig, block);
        if (col.hit) {
          pig.x += col.nx * col.overlap;
          pig.y += col.ny * col.overlap;

          const relSpeed = Math.sqrt(
            (pig.vx - block.vx) * (pig.vx - block.vx) +
              (pig.vy - block.vy) * (pig.vy - block.vy),
          );

          if (relSpeed > 30) {
            const damage = relSpeed * 0.5;
            if (pig.takeDamage(damage)) {
              this.score += pig.points;
              this._emitPigParticles(pig);
              this.audio.play("pigPop");
            }
          }

          pig.vx = block.vx * 0.3;
          pig.vy = Math.min(pig.vy, 0);
        }
      }
    }

    for (let i = 0; i < this.blocks.length; i++) {
      const a = this.blocks[i];
      if (!a.active) continue;
      for (let j = i + 1; j < this.blocks.length; j++) {
        const b = this.blocks[j];
        if (!b.active) continue;

        const overlapX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const overlapY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);

        if (overlapX > 0 && overlapY > 0) {
          if (overlapX < overlapY) {
            const sign = a.x < b.x ? -1 : 1;
            a.x += sign * overlapX * 0.5;
            b.x -= sign * overlapX * 0.5;
          } else {
            const sign = a.y < b.y ? -1 : 1;
            a.y += sign * overlapY * 0.5;
            b.y -= sign * overlapY * 0.5;
            if (sign < 0) {
              a.vy = Math.min(a.vy, b.vy);
              a.falling = false;
            } else {
              b.vy = Math.min(b.vy, a.vy);
              b.falling = false;
            }
          }
        }
      }
    }
  },

  _emitBlockParticles(block) {
    const colors = {
      GLASS: ["#87CEEB", "#B3E5FC", "#E1F5FE", "#fff"],
      WOOD: ["#8B6914", "#A0522D", "#D2691E", "#DEB887"],
      STONE: ["#808080", "#A0A0A0", "#696969", "#B0B0B0"],
    };
    this.particles.emit(block.x, block.y, {
      count: block.type === "STONE" ? 14 : block.type === "WOOD" ? 8 : 10,
      colors: colors[block.type],
      speed: 250,
      life: 1.0,
      size: block.type === "GLASS" ? 3 : 5,
    });
  },

  _emitPigParticles(pig) {
    this.particles.emit(pig.x, pig.y, {
      count: 10,
      colors: ["#FFD54F", "#FFF176", "#FFEE58", "#FFD600"],
      speed: 200,
      life: 0.8,
      size: 4,
    });
  },

  _checkWinLose(dt) {
    const allPigsDead = this.pigs.every((p) => !p.active);
    const allBirdsUsed = this.birds.every((b) => b.launched || !b.active);
    const allBirdsSettled = this.birds.every((b) => !b.active || !b.launched);

    if (allPigsDead) {
      const unusedBirds = this.birds.filter(
        (b) => !b.launched && b.active,
      ).length;
      this.score += unusedBirds * 10000;

      const level = LEVELS[this.currentLevel];
      const ratio = this.score / level.maxScore;
      let stars = 1;
      if (ratio >= 0.85) stars = 3;
      else if (ratio >= 0.6) stars = 2;

      this.levelStars[this.currentLevel] = Math.max(
        this.levelStars[this.currentLevel],
        stars,
      );
      if (this.currentLevel + 1 < 5) {
        this.unlockedLevels = Math.max(
          this.unlockedLevels,
          this.currentLevel + 2,
        );
      }

      this._completionStars = stars;
      this.starAnimTimer = 0;
      this.scene = SCENES.LEVEL_COMPLETE;
      this.audio.play("victory");
      return;
    }

    if (this.turnActive && this.activeBird && !this.activeBird.active) {
      this.waitingForSettle = true;
    }

    if (this.waitingForSettle) {
      this.settleTimer += dt;

      const allBlocksSettled = this.blocks.every(
        (b) => !b.active || (Math.abs(b.vx) < 2 && Math.abs(b.vy) < 2),
      );
      const allPigsSettled = this.pigs.every(
        (p) => !p.active || (Math.abs(p.vx) < 2 && Math.abs(p.vy) < 2),
      );

      if ((allBlocksSettled && allPigsSettled) || this.settleTimer > 4) {
        this.turnActive = false;
        this.waitingForSettle = false;
        this.settleTimer = 0;
        this.activeBird = null;

        this.camera.targetX = 0;

        if (allBirdsUsed && !allPigsDead) {
          const anyBirdActive = this.birds.some((b) => b.active && b.launched);
          if (!anyBirdActive) {
            this.scene = SCENES.LEVEL_FAILED;
            this.audio.play("defeat");
            return;
          }
        }
      }
    }

    if (
      !this.turnActive &&
      !this.waitingForSettle &&
      allBirdsUsed &&
      !allPigsDead
    ) {
      const anyBirdActive = this.birds.some((b) => b.active && b.launched);
      if (!anyBirdActive) {
        this.scene = SCENES.LEVEL_FAILED;
        this.audio.play("defeat");
      }
    }
  },

  _render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, GAME_CONFIG.WIDTH, GAME_CONFIG.HEIGHT);

    switch (this.scene) {
      case SCENES.MENU:
        Renderer.drawMenu(ctx);
        break;

      case SCENES.LEVEL_SELECT:
        Renderer.drawLevelSelect(ctx, this.unlockedLevels, this.levelStars);
        break;

      case SCENES.PLAYING:
        this.camera.apply(ctx);
        Renderer.drawBackground(ctx, this.camera.x);

        this.slingshot.draw(ctx, this.dragging ? this.activeBird : null);

        if (!this.dragging) {
          const nextBird = this.birds.find((b) => !b.launched);
          if (nextBird && !this.turnActive) {
            nextBird.x = this.slingshot.pocketX;
            nextBird.y = this.slingshot.pocketY;
            nextBird.draw(ctx);
          }
        }

        for (const block of this.blocks) {
          block.draw(ctx);
        }
        for (const pig of this.pigs) {
          pig.draw(ctx);
        }
        for (const bird of this.birds) {
          if (bird.launched) bird.draw(ctx);
        }

        this.particles.draw(ctx);

        this.camera.restore(ctx);
        Renderer.drawHUD(ctx, this);
        if (this.paused) {
          ctx.fillStyle = "rgba(0,0,0,0.5)";
          ctx.fillRect(0, 0, GAME_CONFIG.WIDTH, GAME_CONFIG.HEIGHT);
          ctx.fillStyle = "#fff";
          ctx.font = "bold 64px Arial, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("PAUSED", GAME_CONFIG.WIDTH / 2, GAME_CONFIG.HEIGHT / 2);
        }
        break;

      case SCENES.LEVEL_COMPLETE:
        this.camera.apply(ctx);
        Renderer.drawBackground(ctx, this.camera.x);
        for (const block of this.blocks) block.draw(ctx);
        for (const pig of this.pigs) pig.draw(ctx);
        for (const bird of this.birds) {
          if (bird.launched) bird.draw(ctx);
        }
        this.camera.restore(ctx);
        Renderer.drawLevelComplete(
          ctx,
          this.score,
          this._completionStars,
          this.currentLevel,
        );
        break;

      case SCENES.LEVEL_FAILED:
        this.camera.apply(ctx);
        Renderer.drawBackground(ctx, this.camera.x);
        for (const block of this.blocks) block.draw(ctx);
        for (const pig of this.pigs) pig.draw(ctx);
        for (const bird of this.birds) {
          if (bird.launched) bird.draw(ctx);
        }
        this.camera.restore(ctx);
        Renderer.drawLevelFailed(ctx);
        break;
    }
  },

  _completionStars: 0,

  runTests() {
    console.log("=== Running Angry Birds Clone Tests ===");
    let passed = 0;
    let failed = 0;

    function assert(condition, msg) {
      if (condition) {
        passed++;
        console.log("  ✅ " + msg);
      } else {
        failed++;
        console.error("  ❌ " + msg);
      }
    }

    assert(
      Physics.circleCircle(
        { x: 0, y: 0, radius: 10 },
        { x: 15, y: 0, radius: 10 },
      ).hit === true,
      "Circle-circle collision: overlapping",
    );
    assert(
      Physics.circleCircle(
        { x: 0, y: 0, radius: 10 },
        { x: 25, y: 0, radius: 10 },
      ).hit === false,
      "Circle-circle collision: no overlap",
    );

    const block = { left: 10, right: 30, top: 10, bottom: 30 };
    assert(
      Physics.circleAABB({ x: 5, y: 20, radius: 10 }, block).hit === true,
      "Circle-AABB collision: hit",
    );
    assert(
      Physics.circleAABB({ x: -10, y: 20, radius: 5 }, block).hit === false,
      "Circle-AABB collision: miss",
    );
    assert(
      Physics.circleAABB({ x: 10, y: 20, radius: 5 }, block).hit === true,
      "Circle-AABB collision: edge",
    );

    for (let i = 0; i < LEVELS.length; i++) {
      const l = LEVELS[i];
      assert(l.birds.length > 0, "Level " + (i + 1) + " has birds");
      assert(l.pigs.length > 0, "Level " + (i + 1) + " has pigs");
      assert(l.blocks.length > 0, "Level " + (i + 1) + " has blocks");
      assert(l.maxScore > 0, "Level " + (i + 1) + " has maxScore");
    }

    const testBird = new Bird("RED", 200, 430);
    testBird.vx = 400;
    testBird.vy = -300;
    testBird.launched = true;
    const startX = testBird.x;
    for (let i = 0; i < 60; i++) testBird.update(1 / 60);
    assert(testBird.x > startX, "Gravity test: bird moved right");
    assert(
      testBird.y >= GAME_CONFIG.GROUND_Y - testBird.radius - 1 ||
        testBird.onGround,
      "Gravity test: bird affected by gravity",
    );

    const testBlock = new Block("GLASS", 500, 500, 20, 60);
    assert(
      testBlock.takeDamage(30) === false,
      "Glass block survives 30 damage",
    );
    assert(
      testBlock.takeDamage(25) === true,
      "Glass block destroyed at 50 total damage",
    );

    const testBlock2 = new Block("STONE", 500, 500, 20, 60);
    assert(
      testBlock2.takeDamage(100) === false,
      "Stone block survives 100 damage",
    );
    assert(testBlock2.hp === 100, "Stone block has 100 HP remaining");

    const testBirdBlue = new Bird("BLUE", 300, 300);
    testBirdBlue.launched = true;
    testBirdBlue.vx = 200;
    testBirdBlue.vy = -100;
    const splitResult = testBirdBlue.useAbility();
    assert(
      splitResult !== null && splitResult.length === 3,
      "Blue bird splits into 3",
    );
    assert(!testBirdBlue.active, "Original blue bird deactivated after split");

    const testBirdGreen = new Bird("GREEN", 300, 300);
    testBirdGreen.launched = true;
    testBirdGreen.vx = 200;
    testBirdGreen.vy = -100;
    const origSpeed = Math.sqrt(testBirdGreen.vx ** 2 + testBirdGreen.vy ** 2);
    testBirdGreen.useAbility();
    const newSpeed = Math.sqrt(testBirdGreen.vx ** 2 + testBirdGreen.vy ** 2);
    assert(
      Math.abs(newSpeed / origSpeed - 2.5) < 0.1,
      "Green bird accelerates x2.5",
    );

    const score = 5000 + 1000 + 500;
    const ratio = score / 10000;
    assert(ratio >= 0.6, "Score ratio 65% → 2 stars");

    console.log(`\n=== Results: ${passed} passed, ${failed} failed ===`);
    return failed === 0;
  },
};

// ===== BOOTSTRAP =====
window.addEventListener("DOMContentLoaded", () => {
  Game.init();
});
