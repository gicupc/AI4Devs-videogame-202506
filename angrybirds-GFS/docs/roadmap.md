# Roadmap de Implementación — Angry Birds Clone

## Fase 1: Estructura base y Game Loop [x]

- [x] **T-01:** Crear `index.html` con canvas 1280×720 y `style.css` con layout responsive 16:9.
  - Test: El canvas se muestra centrado y escalado en el navegador.
- [x] **T-02:** Crear `game.js` con game loop (`requestAnimationFrame`), delta time y constantes de configuración.
  - Test: `console.log(fps)` muestra ~60 FPS estable.
- [x] **T-03:** Implementar SceneManager con estados: MENU, LEVEL_SELECT, PLAYING, LEVEL_COMPLETE, LEVEL_FAILED.
  - Test: `Game.runTests()` verifica transiciones de escena válidas.

## Fase 2: Motor de física y colisiones [x]

- [x] **T-04:** Implementar sistema de gravedad y movimiento parabólico para entidades.
  - Test: Un objeto lanzado a 45° aterriza en el punto esperado (±5% tolerancia).
- [x] **T-05:** Implementar detección de colisiones: círculo-círculo, círculo-AABB, AABB-suelo.
  - Test: `Game.runTests()` valida 4 casos de colisión (hit, miss, borde, esquina).
- [x] **T-06:** Implementar resolución de colisiones con respuesta (rebote, empuje, daño).
  - Test: Dos objetos que colisionan no se superponen en el frame siguiente.

## Fase 3: Tirachinas y lanzamiento [x]

- [x] **T-07:** Dibujar tirachinas con postes y banda elástica.
  - Test: El tirachinas se renderiza en la posición correcta.
- [x] **T-08:** Implementar mecánica de arrastre: mousedown → drag → mouseup = lanzamiento.
  - Test: Arrastrar y soltar lanza el pájaro con trayectoria parabólica.
- [x] **T-09:** Dibujar trayectoria predictiva (5-8 puntos) durante el arrastre.
  - Test: Los puntos coinciden con la trayectoria real del pájaro.

## Fase 4: Entidades del juego [x]

- [x] **T-10:** Implementar clase Bird con los 3 tipos (Red, Blue, Green) y renderizado fiel al original.
  - Test: Los 3 pájaros se dibujan con colores, ojos, cejas y tamaños correctos.
- [x] **T-11:** Implementar habilidades especiales: Blue split, Green boost.
  - Test: Blue genera 3 sub-pájaros; Green duplica velocidad. Solo se activan una vez en vuelo.
- [x] **T-12:** Implementar bloques (cristal/madera/piedra) con HP, daño, grietas y destrucción.
  - Test: Un bloque de cristal se destruye con un impacto de velocidad ≥X. Piedra resiste.
- [x] **T-13:** Implementar cerdos (pequeño/mediano/grande) con HP, expresiones y daño colateral.
  - Test: Un cerdo recibe daño tanto de pájaro directo como de bloque que cae.

## Fase 5: Sistema de partículas y efectos [x]

- [x] **T-14:** Implementar ParticleSystem con emisión, gravedad, fade-out y reciclaje.
  - Test: Emitir 10 partículas → tras 1s todas tienen life ≤ 0.
- [x] **T-15:** Partículas específicas por material (cristal brillante, madera astilla, piedra escombro, cerdo estrellas).
  - Test: Destruir cada tipo de entidad genera partículas del color correcto.
- [x] **T-16:** Trail del pájaro en vuelo (línea de puntos) y rotación visual de bloques al caer.
  - Test: El trail se dibuja solo mientras el pájaro está en el aire.

## Fase 6: Cámara y fondos [x]

- [x] **T-17:** Implementar Camera con follow, pan manual y clamp a límites del nivel.
  - Test: La cámara sigue al pájaro y no sale de los límites del mundo.
- [x] **T-18:** Dibujar fondos: degradado atardecer, nubes, colinas verdes, terreno.
  - Test: El fondo se renderiza correctamente con parallax sutil.

## Fase 7: Audio [x]

- [x] **T-19:** Implementar AudioManager con Web Audio API: 7 efectos de sonido procedurales.
  - Test: Cada uno de los 7 sonidos se reproduce sin error al llamar `AudioManager.play(tipo)`.

## Fase 8: Diseño de niveles [x]

- [x] **T-20:** Diseñar y configurar los 5 niveles con estructuras, cerdos y pájaros según PRD.
  - Test: Cada nivel carga correctamente y contiene el número de entidades especificado.
- [x] **T-21:** Implementar condiciones de victoria (todos cerdos muertos) y derrota (sin pájaros + cerdos vivos).
  - Test: Victoria y derrota se detectan correctamente en los 5 niveles.

## Fase 9: UI y menús [x]

- [x] **T-22:** Implementar menú principal con título estilo Angry Birds y botón "Jugar".
  - Test: Click en "Jugar" transiciona a LEVEL_SELECT.
- [x] **T-23:** Implementar selector de niveles con estados bloqueado/desbloqueado y estrellas.
  - Test: Solo el nivel 1 está desbloqueado inicialmente. Completar nivel 1 desbloquea nivel 2.
- [x] **T-24:** Implementar HUD en partida: puntuación, pájaros restantes, botón pausa.
  - Test: El HUD muestra datos actualizados durante el juego.
- [x] **T-25:** Implementar pantallas de fin de nivel: estrellas animadas, puntuación, botones.
  - Test: Las estrellas se calculan según los umbrales del PRD.

## Fase 10: Puntuación y polish [x]

- [x] **T-26:** Implementar sistema de puntuación completo (daño + cerdos + bloques + bonus).
  - Test: `Game.runTests()` valida cálculo de puntuación con datos conocidos.
- [x] **T-27:** Polish final: animaciones de entrada de nivel, shake de cámara en impactos, feedback visual.
  - Test: El juego se siente pulido y todos los 5 niveles son jugables de inicio a fin.
- [x] **T-28:** Implementar `Game.runTests()` con suite completa de validación.
  - Test: `Game.runTests()` pasa todos los tests sin errores en consola.
