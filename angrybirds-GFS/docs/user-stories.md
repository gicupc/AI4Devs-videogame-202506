# User Stories: Angry Birds Clone

## US-01: Lanzar pájaro con tirachinas

**Como** jugador, **quiero** arrastrar un pájaro hacia atrás en el tirachinas y soltarlo, **para** lanzarlo con una trayectoria parabólica hacia las estructuras enemigas.

### Criterios de aceptación

- [x] El pájaro se posiciona automáticamente en el tirachinas al inicio del turno.
- [x] Al hacer mousedown sobre el pájaro, se inicia el arrastre.
- [x] La banda elástica se estira visualmente entre los postes y el pájaro.
- [x] Se muestran 5-8 puntos de trayectoria predictiva mientras se arrastra.
- [x] Al soltar (mouseup), el pájaro sale disparado con velocidad proporcional al estiramiento.
- [x] La trayectoria sigue una parábola realista (gravedad constante).
- [x] Hay un radio máximo de estiramiento (~100px).

---

## US-02: Pájaros con habilidades especiales

**Como** jugador, **quiero** activar la habilidad de cada pájaro haciendo click mientras vuela, **para** tener estrategias diferentes según el tipo de pájaro.

### Criterios de aceptación

- [x] **Red:** Sin habilidad especial. Click no hace nada.
- [x] **Blue:** Al hacer click, se divide en 3 pájaros separados 30° entre sí.
- [x] **Green:** Al hacer click, acelera x2.5 en la dirección actual de vuelo.
- [x] La habilidad solo se puede usar una vez por pájaro.
- [x] La habilidad solo funciona mientras el pájaro está en el aire (post-lanzamiento).
- [x] Feedback visual al activar (flash de color).

---

## US-03: Bloques destructibles con HP

**Como** jugador, **quiero** que los bloques se dañen y destruyan al ser impactados, **para** sentir la satisfacción de destruir las estructuras.

### Criterios de aceptación

- [x] Cristal (50 HP): color celeste translúcido, se rompe fácilmente.
- [x] Madera (100 HP): color marrón con vetas, resistencia media.
- [x] Piedra (200 HP): color gris con textura, resistencia alta.
- [x] El daño es proporcional a la velocidad del impacto.
- [x] Los bloques muestran grietas al perder >50% HP.
- [x] Al llegar a 0 HP, se destruyen con partículas del color del material.
- [x] Los bloques superiores caen si se destruye un bloque que los soporta.

---

## US-04: Cerdos como objetivo

**Como** jugador, **quiero** eliminar todos los cerdos del nivel, **para** completarlo y avanzar al siguiente.

### Criterios de aceptación

- [x] Existen 3 tamaños: pequeño (80 HP), mediano (150 HP), grande (250 HP).
- [x] Los cerdos reciben daño directo de pájaros.
- [x] Los cerdos reciben daño colateral de bloques que caen sobre ellos.
- [x] Al eliminarse, emiten partículas de estrellas y sonido "pop".
- [x] Los cerdos tienen expresiones faciales (sonrisa → preocupación al recibir daño).

---

## US-05: Sistema de 5 niveles progresivos

**Como** jugador, **quiero** avanzar por 5 niveles de dificultad creciente, **para** tener un arco de juego completo con progresión.

### Criterios de aceptación

- [x] Nivel 1: Tutorial simple con solo cristal y 2 cerdos pequeños.
- [x] Nivel 2-3: Introducen madera, piedra y nuevos tipos de pájaros.
- [x] Nivel 4-5: Mezclas complejas con más cerdos y estructuras elaboradas.
- [x] Cada nivel tiene un diseño de estructura único y funcional.
- [x] Los niveles se desbloquean secuencialmente al completar el anterior.

---

## US-06: Sistema de puntuación y estrellas

**Como** jugador, **quiero** ver mi puntuación y estrellas al completar un nivel, **para** saber qué tan bien lo hice y motivarme a mejorar.

### Criterios de aceptación

- [x] La puntuación se calcula: daño + cerdos + bloques + bonus pájaros sobrantes.
- [x] ★ = Completar el nivel.
- [x] ★★ = ≥60% de la puntuación máxima teórica.
- [x] ★★★ = ≥85% de la puntuación máxima teórica.
- [x] Las estrellas se muestran con animación al final del nivel.

---

## US-07: Menú y navegación

**Como** jugador, **quiero** un menú principal y selector de niveles, **para** poder elegir qué nivel jugar o reintentar.

### Criterios de aceptación

- [x] Menú principal con título y botón "Jugar".
- [x] Selector de niveles con 5 botones (bloqueados/desbloqueados).
- [x] Los niveles desbloqueados muestran las estrellas obtenidas.
- [x] Pantalla de victoria con puntuación, estrellas, "Reintentar" y "Siguiente".
- [x] Pantalla de derrota con "Reintentar" y "Menú".
- [x] Botón de pausa durante la partida.

---

## US-08: Efectos de partículas

**Como** jugador, **quiero** ver partículas al destruir bloques y cerdos, **para** tener feedback visual satisfactorio.

### Criterios de aceptación

- [x] Cristal: partículas celestes brillantes (8-12 partículas).
- [x] Madera: partículas marrones tipo astilla (6-10 partículas).
- [x] Piedra: partículas grises tipo escombro (10-15 partículas).
- [x] Cerdos: partículas de estrellas amarillas (8-12 partículas).
- [x] Las partículas tienen gravedad, se desvanecen y desaparecen en ~1 segundo.

---

## US-09: Audio con Web Audio API

**Como** jugador, **quiero** escuchar efectos de sonido, **para** tener una experiencia inmersiva y feedback auditivo.

### Criterios de aceptación

- [x] Sonido de estiramiento (tono que sube con la tensión del tirachinas).
- [x] Swoosh al lanzar.
- [x] Golpe al impactar (varía según material).
- [x] Crujido/rotura al destruir bloque.
- [x] Pop cómico al eliminar cerdo.
- [x] Fanfarria al ganar nivel.
- [x] Tono triste al perder nivel.
- [x] Todos generados proceduralmente con Web Audio API (sin archivos).

---

## US-10: Fondos y estética visual

**Como** jugador, **quiero** fondos cálidos estilo Angry Birds, **para** sentir la estética del juego original.

### Criterios de aceptación

- [x] Fondo con degradado cálido (naranja/rosa tipo atardecer).
- [x] Nubes decorativas suaves.
- [x] Colinas verdes en el horizonte.
- [x] Terreno/suelo con textura de tierra.
- [x] Los pájaros tienen ojos, cejas y expresiones fieles al estilo original.
- [x] Los cerdos tienen ojos, nariz y sonrisa.
