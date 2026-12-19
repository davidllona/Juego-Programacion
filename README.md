# ¿Tienes un minuto?

Un juego de oficina y código en pixel art, para móvil y ordenador.

Eres programador y todo el mundo necesita «solo un minuto». Te piden cosas, tú miras el contrato y los tickets, y decides: **me pongo** o **no me toca**. Lo que te toca se programa con minijuegos, y a las seis hay que estar en casa.

**Juega aquí: [juego-programacion.vercel.app](https://juego-programacion.vercel.app)**

![Portada del juego](img/portada.png)

## Qué tiene

- **Seis semanas de trabajo:** la primera es para aprender y cada una añade una complicación: normas que cambian cada día, gente que se cansa de esperar, webs que se caen, una auditoría y el lanzamiento. Las que superas se pueden volver a elegir.
- **Encargos con fecha:** proyectos de varias partes que puedes adelantar cuando quieras, pero que vencen un día concreto.
- **Cosas que pasan porque sí:** Croqueta se cuela en la oficina, tu madre trae lentejas, Outluk te pregunta cosas mientras programas.
- **123 retos de 23 tecnologías:** HTML, CSS, JavaScript, React, Vue, Three.js, SQL, PHP, PrestaShop, Adobe Campaign, Java, Kotlin, Swift, Python, Git y más. Cada uno explica lo que enseña, y hay un modo para practicar sin reloj.
- **Sonido sin un solo archivo de audio:** murmullo, teclados, impresora, pasos, voces sin palabras y el perro. Todo se genera en el navegador.
- **Vida de oficina:** correos, chats, un planner, café, baño, un jefe que vigila y ofertas por Linkedón.
- **Casa:** facturas, familia y un perro que se llama Croqueta.

## Cómo probarlo

No hay que instalar ni compilar nada. Sirve la carpeta y ábrela en el navegador:

```bash
npx serve .
```

## Dónde está cada cosa

| Archivo | Qué hay |
|---|---|
| `index.html` | La página |
| `css/juego.css` | Los estilos |
| `js/juego.js` | El juego entero |
| `vendor/` | Three.js 0.160.0 |
| `fuentes/` | Jersey 10 y Jersey 15 |

Dentro de `js/juego.js`, busca estos nombres para cambiar cosas:

| Busca | Para cambiar |
|---|---|
| `PLAN` | La dificultad de cada día y semana |
| `NIVEL` | El nombre de cada semana |
| `normasDe` | Las normas del día |
| `son` | Los efectos de sonido, uno por línea |
| `ambiente`, `SUELTOS` | Lo que se oye de fondo en la oficina, el bar y casa |
| `PROY` | Los encargos con fecha |
| `COSAS` | Lo que puedes encontrar en el suelo |
| `LIOS`, `INTER`, `SUCESOS` | Lo que pasa al azar |
| `DINERO` y `SUBE` | Sueldo y facturas |
| `DIAS`, `VISITAS`, `MARRONES` | Lo que te piden |
| `BANCO`, `BANCO2`, `AVERIA`, `MINIS` | Los retos de código |
| `CHATS`, `VERA`, `LINKE` | Los mensajes |
| `GENTE`, `TRAJE` | Las caras y los muñecos |

Añade `?pruebas` a la dirección para tener `__juego` en la consola.

## Hecho con

[Three.js](https://threejs.org) (MIT) para la oficina, y las fuentes [Jersey](https://fonts.google.com/specimen/Jersey+10) (SIL Open Font License). Los dibujos se generan por código.
