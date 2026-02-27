# Laboratorio 4 - disci-app (HTML, CSS y JS puro)

## 1. Descripción
Este proyecto implementa una web-app de gamification llamada **disci-app** para reforzar hábitos. El usuario crea misiones, las completa y gana XP para subir de categoría.

Todo el desarrollo está hecho con **HTML, CSS y JavaScript puro**, sin librerías ni frameworks.

## 2. Requisitos funcionales cubiertos
- Crear misiones con campos: `nombre`, `descripción`, `dificultad`.
- Dificultad con XP fijo:
  - Fácil: 10 XP
  - Normal: 25 XP
  - Difícil: 50 XP
- XP global como suma de misiones completadas.
- Tres categorías por XP:
  - `Aprendiz`: 0-49 XP
  - `Disciplinado`: 50-149 XP
  - `Maestro`: 150+ XP
- `console.log("[MISION_CREADA]", misionCreada)` por cada misión creada.
- Visualización legible de misiones en lista.
- Al completar, la misión cambia a estado exacto: `SUCCESFUL`.
- Prevención de doble completado (no duplica XP).

## 3. Estructura del proyecto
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

## 4. Instalación y ejecución local
### Opción A: abrir directamente
1. Ir a `app/index.html`.
2. Abrir el archivo en el navegador.

### Opción B: servidor local simple (recomendado)
Desde la raíz del repositorio:

```bash
python3 -m http.server 8000
```

Luego abrir:

```text
http://localhost:8000/app/
```

## 5. Uso de la aplicación
1. Completar el formulario con nombre, descripción y dificultad.
2. Presionar **Crear misión**.
3. Revisar consola del navegador para ver el log de validación.
4. Presionar **Marcar como completada** en una misión pendiente.
5. Ver actualización en tiempo real de:
   - XP global
   - Categoría actual
   - Estado `SUCCESFUL`

## 6. Validación rápida (checklist)
- [ ] Se pueden crear misiones fáciles/normal/difíciles con XP correcto.
- [ ] Se registra el `console.log` por cada creación.
- [ ] El estado cambia a `SUCCESFUL` al completar.
- [ ] No se puede sumar XP dos veces por la misma misión.
- [ ] Cambia categoría al alcanzar 50 y 150 XP.
- [ ] No hay uso de librerías ni frameworks.

## 7. Evidencias
- Capturas: `evidence/screenshots/`
- Video: `evidence/video/`

> Nota: agrega en esas carpetas las evidencias finales de ejecución para entrega.

## 8. Extra opcional: Nginx local
Se incluye configuración en `deploy/nginx/default.conf`.

Ejemplo con Docker y Nginx (sirviendo `/app`):

```bash
docker run --rm \
  -p 8080:8080 \
  -v "$PWD":/usr/share/nginx/html:ro \
  -v "$PWD/deploy/nginx/default.conf":/etc/nginx/conf.d/default.conf:ro \
  nginx:stable
```

Abrir en navegador:

```text
http://localhost:8080/
```

## 9. Entregables pendientes manuales
- Video demostrando todas las funcionalidades.
- Capturas de pantalla definitivas.
- Publicar el repositorio remoto con mínimo 3 commits relevantes.
