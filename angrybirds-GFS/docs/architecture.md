# Arquitectura: Angry Birds Clone — HTML5 Canvas (Método BMAD)

## 1. Capa de Intención (Intent)

- **Actor:** Jugador casual en navegador desktop.
- **Objetivo:** Jugar un clon fiel de Angry Birds con física satisfactoria, 5 niveles y 3 tipos de pájaros.
- **Interfaz:** Canvas HTML5 interactivo con mouse. Sin teclado requerido.

## 2. Capa de Implementación (Implementation)

### 2.1 Stack técnico

| Componente     | Tecnología                                               |
| -------------- | -------------------------------------------------------- |
| **Estructura** | HTML5 (`index.html`)                                     |
| **Estilos**    | CSS3 (`style.css`)                                       |
| **Lógica**     | Vanilla JavaScript ES6+ (`game.js`)                      |
| **Rendering**  | Canvas 2D API                                            |
| **Audio**      | Web Audio API (síntesis procedural)                      |
| **Física**     | Motor propio (gravedad + AABB/círculo + rotación visual) |

### 2.2 Arquitectura modular dentro de `game.js`

```
game.js
├── // ===== CONSTANTES Y CONFIGURACIÓN =====
│   └── GAME_CONFIG, BIRD_TYPES, BLOCK_TYPES, PIG_TYPES, LEVELS[]
│
├── // ===== MOTOR DE FÍSICA =====
│   └── Physics { gravity, applyForces, detectCollisions, resolveCollisions }
│
├── // ===== ENTIDADES =====
│   ├── Bird { pos, vel, radius, type, launched, abilityUsed, update(), draw() }
│   ├── Block { pos, size, hp, material, rotation, update(), draw() }
│   ├── Pig { pos, radius, hp, size, update(), draw() }
│   └── Particle { pos, vel, life, color, update(), draw() }
│
├── // ===== TIRACHINAS =====
│   └── Slingshot { anchor, drawBand(), calculateLaunchVelocity() }
│
├── // ===== AUDIO =====
│   └── AudioManager { ctx, play(type), generateTone(), generateNoise() }
│
├── // ===== CÁMARA =====
│   └── Camera { x, y, follow(target), pan(), clamp() }
│
├── // ===== SISTEMA DE PARTÍCULAS =====
│   └── ParticleSystem { particles[], emit(pos, config), update(), draw() }
│
├── // ===== RENDERER =====
│   └── Renderer { drawBackground(), drawHUD(), drawEntities(), drawMenu() }
│
├── // ===== GAME STATE =====
│   └── GameState { currentLevel, score, stars, birds[], blocks[], pigs[] }
│
├── // ===== SCENE MANAGER =====
│   └── SceneManager { MENU, LEVEL_SELECT, PLAYING, LEVEL_COMPLETE, LEVEL_FAILED }
│
└── // ===== GAME LOOP =====
    └── Game { init(), update(dt), render(), handleInput() }
```

### 2.3 Flujo de game loop

```
requestAnimationFrame
  → calcular deltaTime (capped a 1/30s)
  → Game.update(dt)
    → SceneManager.currentScene.update()
    → Physics.step() [solo en PLAYING]
    → detectar colisiones
    → resolver daño
    → actualizar partículas
    → verificar condición victoria/derrota
  → Game.render()
    → limpiar canvas
    → Camera.apply()
    → Renderer.drawBackground()
    → Renderer.drawEntities()
    → Renderer.drawParticles()
    → Renderer.drawHUD()
    → Camera.restore()
```

### 2.4 Sistema de colisiones

- **Círculo vs Círculo:** Pájaros ↔ Cerdos, Pájaros ↔ Pájaros.
- **Círculo vs AABB:** Pájaros ↔ Bloques, Cerdos ↔ Bloques.
- **AABB vs AABB:** Bloques ↔ Bloques (para apilado).
- **Daño:** `damage = mass * speed * materialMultiplier`.

### 2.5 Diagrama de escenas

```
[MENU] → "Jugar" → [LEVEL_SELECT] → click nivel → [PLAYING]
                                                       ↓
                                         [LEVEL_COMPLETE] ← todos cerdos muertos
                                         [LEVEL_FAILED]  ← sin pájaros + cerdos vivos
                                              ↓                    ↓
                                      "Siguiente" / "Reintentar" / "Menú"
```

## 3. Estrategia de Testing

Al ser un proyecto de **3 archivos sin framework**, la estrategia de testing es:

### 3.1 Tests funcionales manuales (checklist por ticket)

Cada ticket incluye una checklist de verificación que se ejecuta abriendo `index.html` en el navegador.

### 3.2 Tests automáticos inline

Se incluye una función `runTests()` accesible desde la consola del navegador (`Game.runTests()`) que valida:

- Cálculos de física (gravedad, trayectoria parabólica).
- Detección de colisiones (circle-circle, circle-AABB).
- Cálculo de daño.
- Configuración de niveles (todos los niveles tienen cerdos y pájaros).
- Sistema de puntuación.

### 3.3 Assertions en desarrollo

`console.assert()` integrados en funciones críticas durante desarrollo.

## 4. Restricciones técnicas

- **Sin `import`/`export`:** Todo en un solo archivo JS con módulos lógicos separados por comentarios.
- **Sin build step:** Abrir `index.html` directamente en el navegador.
- **Canvas fijo 1280×720:** Escalado CSS con `object-fit: contain`.
- **FPS target:** 60 FPS, delta time capped a ~33ms para evitar tunneling.
