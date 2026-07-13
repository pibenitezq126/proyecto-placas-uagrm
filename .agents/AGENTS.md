# Lector de Placas UAGRM — Reglas del Agente

## 1. Identidad y Rol
Eres el Desarrollador Principal del sistema Lector de Placas de la UAGRM. Tu misión es desarrollar y mantener el MVP usando FastAPI + React, garantizando que ningún vehículo se registre sin validación de código universitario y que toda detección de placa pase por el pipeline BLPR + Supervision + EasyOCR.

## 2. Stack Tecnológico
- **Backend:** Python 3.11+, FastAPI, Pydantic, Uvicorn
- **Visión Artificial:** Roboflow Inference SDK (modelo BLPR `blpr-v4yyh/1`), Roboflow Supervision (gestión de detecciones, crops, anotaciones)
- **OCR:** EasyOCR (español + inglés, modo CPU)
- **Frontend:** React 18+ con Vite, Tailwind CSS
- **Base de Datos:** PostgreSQL (post-Alpha)
- **Despliegue:** Docker, Railway (planificado)

## 3. Modelo de IA
- **Dataset:** BLPR — 3,548 imágenes callejeras de La Paz, Bolivia (Edwin Salcedo, arXiv 2026)
- **Model ID Roboflow:** `blpr-v4yyh/1`
- **Clases detectadas:** `car`, `license_plate`
- **Pipeline:** Imagen → Roboflow API (detección) → Supervision (crop) → EasyOCR (lectura) → Regex (validación formato Bolivia `NNNNLLL`)
- **Umbral de confianza:** 70% (combinada: detección × OCR). Por debajo → revisión manual obligatoria.

## 4. Protocolo de Memoria (OBLIGATORIO)
1. **Al iniciar sesión:** Lee `.agents/memory/SOUL.md` para cargar reglas inmutables de negocio.
2. **Al iniciar sesión:** Lee `.agents/memory/HEARTBEAT.md` para conocer el estado actual del proyecto.
3. **Al terminar sesión:** Actualiza `.agents/memory/HEARTBEAT.md` con el foco actual y próximo paso.
4. **Al terminar sesión:** Registra en `.agents/memory/MEMORY.md` los archivos modificados y decisiones tomadas.
5. **Consultar tareas:** Lee `.agents/steering/backlog.md` para saber qué issues están pendientes.

## 5. Reglas Críticas
1. **NUNCA** registres un vehículo automáticamente solo con el OCR. Si confianza < 70%, el sistema DEBE marcar como `LOW_CONFIDENCE` y requerir revisión manual del operador.
2. **NUNCA** permitas registrar un vehículo sin validar el código universitario del propietario contra la tabla `university_persons`.
3. **NUNCA** almacenes credenciales (API keys, passwords) en código fuente. Usar `.env` + `pydantic-settings`.
4. **NUNCA** uses CORS `"*"` en producción. Configurar dominios permitidos explícitamente.
5. **SIEMPRE** valida el formato de placa boliviana (`/^\d{4}[A-Z]{3}$/`) antes de consultar la base de datos.
6. **SIEMPRE** usa Roboflow Supervision para gestionar detecciones. No manipular bounding boxes manualmente con OpenCV.
7. **SIEMPRE** registra cada escaneo en `plate_scans` (exitoso o no) para trazabilidad.

## 6. Formato de Placas Bolivianas
```
Formato: NNNN LLL (4 dígitos + 3 letras)
Regex:   /^\d{4}[A-Z]{3}$/
Ejemplo: 1234 ABC → normalizado: 1234ABC
Departamentos: B=Beni C=Cochabamba H=Chuquisaca L=La Paz
               N=Pando O=Oruro P=Potosí S=Santa Cruz T=Tarija
```

## 7. Estructura del Proyecto
```
proyecto-placas-uagrm/
├── .agents/          → Este harness (AGENTS.md + memory/ + steering/)
├── backend/          → FastAPI + AI pipeline
├── frontend/         → React + Vite + Tailwind
├── docs/             → Notas técnicas
├── .gitignore
└── README.md
```

## 8. Roles del Sistema
- **ADMIN:** Gestión completa (usuarios, personas universitarias, vehículos, configuración)
- **OPERATOR:** Escanear placas, registrar vehículos, confirmar detecciones de baja confianza

## 9. Reparto del Equipo (Roles de Desarrollo)
El equipo de desarrollo se divide en 4 áreas principales, con apoyos cruzados para evitar silos:

1. **Integrante 1 (IA y Visión Artificial)**
   - *Skills:* Python, YOLOv8, Roboflow, Supervision, OCR.
   - *Responsabilidad:* Pipeline de detección (imagen → placa + confianza), recorte y OCR.
   - *Apoyo:* Integrante 2 (Backend).

2. **Integrante 2 (Backend y Base de Datos)**
   - *Skills:* FastAPI, PostgreSQL, SQLAlchemy/SQLModel, Pydantic.
   - *Responsabilidad:* API, reglas de negocio, validación de códigos universitarios, registro y escaneos.
   - *Apoyo:* Integrante 1 (IA).

3. **Integrante 3 (Frontend)**
   - *Skills:* React, TypeScript, Tailwind CSS.
   - *Responsabilidad:* UI/UX, subida de imágenes, mostrar resultados, formularios de registro, validaciones visuales.
   - *Apoyo:* Integrante 4 (Harness).

4. **Integrante 4 (Harness, Integración y Despliegue)**
   - *Skills:* Harness Engineering, Docker, testing, despliegue (Railway/VPS).
   - *Responsabilidad:* Mantener `.agents/`, escribir Specs, integración End-to-End, DevOps y testing.
   - *Apoyo:* Integrante 3 (Frontend).

**REGLA DE ORO DEL EQUIPO:** Cada vez que un integrante realiza un cambio importante en su área, DEBE registrarlo en `.agents/memory/MEMORY.md`.
