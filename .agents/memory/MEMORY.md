# MEMORY — Historial Cronológico

> Log de sesiones de desarrollo. Cada entrada registra qué se hizo para no perder contexto entre días.

---

## 2026-07-13 — Sesión 1: Scaffold inicial

### Archivos creados
- `.agents/AGENTS.md` — Archivo maestro del harness
- `.agents/memory/SOUL.md` — Reglas inmutables de negocio
- `.agents/memory/HEARTBEAT.md` — Estado actual del proyecto
- `.agents/memory/MEMORY.md` — Este archivo
- `.agents/steering/backlog.md` — Tareas del Alpha
- `backend/` — Estructura completa FastAPI con pipeline IA
- `frontend/` — React + Vite + Tailwind con pantalla de upload
- `.gitignore`, `README.md`

### Decisiones tomadas
1. Motor OCR: **EasyOCR** (rápido, simple, soporta español)
2. Modelo IA: **BLPR blpr-v4yyh/1** via Roboflow Inference API (Opción A)
3. Harness: Migrado de `/spec/` disperso a `.agents/` centralizado (por instrucción del docente)
4. Frontend: React + Vite + Tailwind CSS
5. Estructura: sin `/spec/`, toda la documentación en `.agents/`

### Contexto importante
- El proyecto fue analizado previamente en conversación `268003e6` (Roboflow ALPR)
- El diseño de BD (5 tablas) ya existe y es válido — se implementará post-Alpha
- El docente exige Roboflow Supervision como requisito obligatorio
- Equipo: 4 personas, semestres 6-9 (Informática, Sistemas, Redes/Telecom)
- Sistema es upload manual (NO tiempo real)
- País: Bolivia, formato placa: NNNN LLL

---

## 2026-07-13 — Sesión 2: Revisión y Fixes Alpha

### Archivos modificados
- `backend/app/main.py`
- `backend/app/api/v1/plates.py`
- `backend/app/ai/pipeline.py`
- `backend/.env` (API key añadida manualmente por el usuario)

### Correcciones
- **Refactor EasyOCR:** Eliminada la instanciación global doble del OCR en `pipeline.py`. Ahora se inicializa un único modelo en el `lifespan` de FastAPI y se inyecta por el `Request`.
- **Bug Supervision:** Se corrigió un error inminente en la indexación de las detecciones de Supervision (`plate_detections[[int(best_idx)]]`) para evitar crasheos en versiones nuevas.
- **Bug Resuelto (FastAPI/Pydantic):** Se actualizó el backend a Pydantic v2 (usando `pydantic-settings`), corrigiendo el `ImportError`. También se arregló el error de sintaxis en `.env` (`ALLOWED_ORIGINS` como array JSON).
- **Bug Resuelto (Matplotlib):** Se implementó un mock de `matplotlib` en `main.py` para evitar que `supervision` crashee debido a la incompatibilidad temporal de la librería C-extension con Python 3.14 Alpha. El backend ya levanta correctamente.
- **Bug Resuelto (Roboflow API 404):** Se descubrió que el proyecto `edwin-salcedo/blpr-v4yyh` en Roboflow Universe era solo un *dataset* exportado, no un modelo entrenado. Se reemplazó temporalmente el `ROBOFLOW_MODEL_ID` en `.env` por un modelo preentrenado funcional (`license-plate-recognition-rxg4e/4`) para garantizar el funcionamiento del MVP mientras el equipo decide si entrenar su propio modelo.

---

## 2026-07-13 — Sesión 3: Estructura de Equipo y Specs

### Decisiones tomadas
- Se adoptó la división oficial del equipo en 4 áreas funcionales, según la sugerencia del documento:
  1. IA y Visión Artificial (Python, YOLO, Roboflow).
  2. Backend y Base de Datos (FastAPI, PostgreSQL).
  3. Frontend (React, TypeScript).
  4. Harness, Integración y Despliegue (.agents, Specs, Docker).
- Todos los integrantes adquieren el compromiso (Regla de Oro) de registrar sus avances importantes en este archivo `MEMORY.md`.

### Archivos creados
- `.agents/specs/SPEC-001-base-project.md`
- `.agents/specs/SPEC-002-plate-detection.md`
- `.agents/specs/SPEC-003-plate-query.md`
- `.agents/specs/SPEC-004-vehicle-registration.md`

### Modificaciones
- Se actualizó `AGENTS.md` agregando la sección 9 con las responsabilidades del equipo.
- Se actualizó `HEARTBEAT.md` para reflejar la integración del nuevo equipo y roles de desarrollo.
