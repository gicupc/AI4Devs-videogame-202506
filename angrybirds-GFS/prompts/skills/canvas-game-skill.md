# Skill: HTML5 Canvas Game Development

## Normas técnicas

1. **Canvas nativo:** Solo Canvas 2D API. Cero librerías.
2. **Game loop:** `requestAnimationFrame` con delta time capped a 33ms.
3. **Coordenadas:** Origen top-left. Y crece hacia abajo. Gravedad = valor positivo en Y.
4. **Estructura JS:** Módulos lógicos separados por bloques de comentarios `// ===== NOMBRE =====`.
5. **Entidades:** Clases ES6 con métodos `update(dt)` y `draw(ctx)`.
6. **Colisiones:** AABB para rectángulos, distancia euclidiana para círculos.
7. **Audio:** Web Audio API con OscillatorNode + GainNode. Crear AudioContext en primer click del usuario.
8. **Performance:** Object pooling para partículas. Máximo 200 partículas simultáneas.
9. **Input:** Registrar eventos en canvas, no en window. Convertir coordenadas mouse a coordenadas mundo.
10. **Estado:** Máquina de estados finita para escenas. Un solo objeto Game global.
