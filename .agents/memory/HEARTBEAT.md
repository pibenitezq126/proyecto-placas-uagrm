# HEARTBEAT — Estado Actual del Proyecto

> Última actualización: 2026-07-13

## Fase Actual
**Alpha — Mínimo Funcional**

## Foco Actual
- Corrección de bugs críticos de inicialización (EasyOCR) y API de Supervision.
- Configuración de variables de entorno lista.

## Próximo Paso
- **Crítico:** Resolver incompatibilidad de versiones entre FastAPI y Pydantic (`ImportError: cannot import name 'TypeAdapter' from 'pydantic'`). Al parecer se está usando Pydantic v1 con una versión de FastAPI que exige v2.
- Probar pipeline con imagen real de placa boliviana (ISSUE-2).
- Conectar frontend con backend y validar flujo completo (ISSUE-3).

## Blockers
- El backend falla al iniciar debido a incompatibilidad de dependencias (Pydantic vs FastAPI).

## Decisiones Recientes
- Se inyectó EasyOCR desde el state de FastAPI (`lifespan`) en lugar de usar variables globales en `pipeline.py` para optimizar memoria.
- Se corrigió la extracción del bounding box en `pipeline.py` para compatibilidad con la nueva API de Supervision.
- Se formalizó la división del equipo en 4 áreas principales (IA, Backend, Frontend, Harness) y se crearon los documentos iniciales de especificación (`.agents/specs/`).
