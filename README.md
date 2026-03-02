# Laboratorio 4 - disci-app

Aplicación web de gamification para reforzar hábitos diarios.  
El proyecto fue desarrollado con **HTML, CSS y JavaScript puro**, sin librerías ni frameworks.

## Descripción general

La aplicación permite crear y completar misiones (hábitos), asignando experiencia (XP) según la dificultad.  
El progreso del usuario se refleja en un XP global y en una categoría dinámica.

## Funcionalidades implementadas

- Creación de misiones con campos `nombre`, `descripcion` y `dificultad`.
- Asignación automática de XP por dificultad:
  - `facil`: 10 XP
  - `normal`: 25 XP
  - `dificil`: 50 XP
- Registro en consola por cada misión creada:
  - `console.log("[MISION_CREADA]", misionCreada)`
- Listado legible de misiones con su información completa.
- Cambio de estado de misión a `SUCCESFUL` al completarla.
- Prevención de doble completado (no suma XP dos veces).
- Cálculo de XP global en tiempo real.
- Categorización automática por XP:
  - `Aprendiz`: 0-49 XP
  - `Disciplinado`: 50-149 XP
  - `Maestro`: 150+ XP

## Modelo de datos

```js
{
  id: string,
  nombre: string,
  descripcion: string,
  dificultad: "facil" | "normal" | "dificil",
  xp: number,
  estado: "PENDIENTE" | "SUCCESFUL"
}
```

## Estructura del repositorio

```text
.
├── Docs/
│   └── Laboratorio 4 - JS.pdf
├── app/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── app.js
│   └── assets/
│       └── img/
├── evidence/
│   ├── screenshots/
│   └── video/
├── deploy/
│   └── nginx/
│       └── default.conf
├── README.md
└── .gitignore
```

## Ejecución local

### Servidor simple

```bash
python3 -m http.server 8000
```

URL:

```text
http://localhost:8000/app/
```

### Despliegue opcional con Nginx (Docker)

```bash
docker run --rm \
  -p 8081:8080 \
  -v "$PWD":/usr/share/nginx/html:ro \
  -v "$PWD/deploy/nginx/default.conf":/etc/nginx/conf.d/default.conf:ro \
  nginx:stable
```

URL:

```text
http://localhost:8081/
```

## Evidencias

- Capturas de pantalla en `evidence/screenshots/`.
- Video demostrativo en `evidence/video/`.

## Criterios verificados

- Desarrollo en HTML/CSS/JS puro.
- Funcionalidades solicitadas por el enunciado implementadas.
- Estructura del repositorio organizada por directorios.
- Historial de commits con avances relevantes.
