# SPEC-001: Proyecto Base y Entorno (MVP)

## Descripción
Configuración inicial del entorno de desarrollo que soporta el trabajo de los 4 integrantes del equipo.

## Responsables
- Integrante 2 (Estructura Backend)
- Integrante 3 (Estructura Frontend)
- Integrante 4 (Harness, Dockerización)

## Requerimientos
1. **Backend:** FastAPI levantando en puerto 8000 con configuración de variables de entorno (Pydantic Settings).
2. **Frontend:** React + TypeScript + TailwindCSS inicializado con Vite, levantando en puerto 5173.
3. **Comunicación:** CORS configurado en backend para permitir peticiones del frontend.
4. **Harness:** Estructura `.agents/` inicializada y reglas de negocio en `SOUL.md`.

## Criterios de Aceptación
- [ ] Ejecutar `uvicorn app.main:app` levanta la API sin errores y muestra la documentación en `/docs`.
- [ ] Ejecutar `npm run dev` levanta el frontend y se puede ver en el navegador.
- [ ] El frontend puede hacer un request de prueba al backend (`/api/v1/plates/health`) exitosamente.
