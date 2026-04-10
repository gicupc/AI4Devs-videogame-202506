# PRD: Angry Birds Clone — HTML5 Canvas (Spec-kit Edition)

## 1. Contexto y Alcance

Clon funcional de Angry Birds construido enteramente con **HTML5 Canvas puro** (cero librerías externas). El juego se distribuye como 3 archivos (`index.html`, `style.css`, `game.js`) que se abren directamente en un navegador moderno.

- **Plataforma objetivo:** Navegadores desktop modernos (Chrome, Firefox, Edge).
- **Resolución Canvas:** 1280×720 (escalable al contenedor).
- **Sin dependencias externas:** Todo el rendering, física y audio se implementan desde cero.

## 2. Especificaciones Funcionales

### 2.1 Core Gameplay

- **Tirachinas:** Ubicado a la izquierda del escenario. El jugador arrastra el pájaro hacia atrás con el ratón; al soltar, se lanza con trayectoria parabólica. Se muestra una línea de trayectoria predictiva (5-8 puntos) mientras se arrastra.
- **Cámara:** Scroll horizontal automático que sigue al pájaro tras el lanzamiento. El jugador puede arrastrar la cámara manualmente.

### 2.2 Pájaros (3 tipos)

| Tipo      | Color | Radio | Habilidad (click en vuelo)          | Daño base   |
| --------- | ----- | ----- | ----------------------------------- | ----------- |
| **Red**   | Rojo  | 15px  | Ninguna (estándar)                  | 100         |
| **Blue**  | Azul  | 12px  | Se divide en 3 pájaros en abanico   | 60 cada uno |
| **Green** | Verde | 15px  | Acelera x2.5 en la dirección actual | 150         |

- Cada nivel asigna una secuencia predefinida de pájaros (3-6 por nivel).
- Los pájaros no usados al completar el nivel otorgan 10.000 pts bonus cada uno.

### 2.3 Bloques destructibles

| Material    | Color               | HP  | Resistencia a impacto | Partículas al destruir |
| ----------- | ------------------- | --- | --------------------- | ---------------------- |
| **Cristal** | Celeste translúcido | 50  | Baja                  | Fragmentos brillantes  |
| **Madera**  | Marrón con vetas    | 100 | Media                 | Astillas               |
| **Piedra**  | Gris con textura    | 200 | Alta                  | Escombros              |

- Los bloques reciben daño proporcional a la velocidad del impacto.
- Al alcanzar 0 HP, el bloque se destruye con partículas y da puntos (cristal: 500, madera: 1000, piedra: 1500).
- Los bloques soportan gravedad: si un bloque debajo se destruye, los superiores caen.

### 2.4 Cerdos (enemigos)

| Tipo        | Radio | HP  | Puntos |
| ----------- | ----- | --- | ------ |
| **Pequeño** | 14px  | 80  | 5.000  |
| **Mediano** | 20px  | 150 | 8.000  |
| **Grande**  | 28px  | 250 | 12.000 |

- Los cerdos pueden recibir daño directo de pájaros o daño colateral de bloques que caen sobre ellos.
- Nivel completado cuando todos los cerdos son eliminados.
- Nivel fallido cuando se agotan los pájaros y quedan cerdos vivos.

### 2.5 Niveles (5 niveles de dificultad creciente)

| Nivel | Cerdos                 | Materiales predominantes  | Pájaros disponibles    | Descripción        |
| ----- | ---------------------- | ------------------------- | ---------------------- | ------------------ |
| 1     | 2 pequeños             | Solo cristal              | 3 Red                  | Tutorial básico    |
| 2     | 2 pequeños + 1 mediano | Cristal + madera          | 2 Red, 2 Blue          | Introducción Blue  |
| 3     | 3 pequeños + 1 mediano | Madera + piedra           | 2 Red, 1 Blue, 2 Green | Introducción Green |
| 4     | 2 medianos + 1 grande  | Cristal + madera + piedra | 2 Red, 2 Blue, 2 Green | Mezcla completa    |
| 5     | 3 medianos + 2 grandes | Piedra predominante       | 2 Red, 2 Blue, 2 Green | Fortaleza final    |

### 2.6 Sistema de puntuación y estrellas

- **Puntuación:** Daño infligido + cerdos eliminados + bonus pájaros sobrantes + bloques destruidos.
- **Estrellas por nivel:**
  - ★ = Completar el nivel.
  - ★★ = Completar con ≥60% de puntuación máxima teórica.
  - ★★★ = Completar con ≥85% de puntuación máxima teórica.

### 2.7 Interfaz de usuario

- **Menú principal:** Título del juego + botón "Jugar" + selector de nivel (niveles bloqueados/desbloqueados).
- **HUD en partida:** Puntuación actual, pájaros restantes (iconos), botón pausa.
- **Pantalla fin de nivel:** Estrellas obtenidas, puntuación, botones "Reintentar" / "Siguiente nivel".
- **Sin persistencia:** No se guarda progreso entre sesiones (localStorage opcional futuro).

### 2.8 Audio (Web Audio API)

- Sonido de estiramiento del tirachinas (tono que sube con la tensión).
- Sonido de lanzamiento (swoosh).
- Impacto (golpe seco, varía según material).
- Destrucción de bloque (crujido/rotura).
- Cerdo eliminado (pop cómico).
- Victoria de nivel (fanfarria corta).
- Derrota (tono triste).

### 2.9 Efectos visuales

- **Partículas:** Al destruir bloques (color según material), al eliminar cerdos (estrellas).
- **Trail:** Línea de puntos tras el pájaro en vuelo.
- **Fondos:** Degradados cálidos (atardecer naranja/rosa), nubes, colinas verdes, terreno.
- **Rotación visual:** Bloques giran ligeramente al recibir impacto o al caer.

## 3. Reglas de Negocio (Constraints)

- **Cero dependencias externas:** Ni librerías JS, ni imágenes, ni fuentes externas. Todo Canvas + Web Audio API.
- **3 archivos máximo:** `index.html`, `style.css`, `game.js`.
- **Performance:** Mantener 60 FPS con hasta 50 objetos en pantalla.
- **Responsive:** El canvas se escala al contenedor manteniendo aspect ratio 16:9.
- **Separación de concerns:** Física, rendering, game state y audio en módulos lógicos separados dentro de `game.js`.

## 4. Definición de Hecho (Definition of Done)

- Los 5 niveles son jugables de principio a fin.
- Los 3 tipos de pájaros funcionan con sus habilidades.
- Los 3 tipos de bloques se destruyen correctamente con partículas.
- El sistema de puntuación y estrellas funciona.
- Los sonidos se reproducen en los eventos correctos.
- El menú y las transiciones entre niveles funcionan.
- El juego mantiene 60 FPS en un navegador moderno.
