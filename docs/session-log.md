# Sesión de Desarrollo — Log

## 2026-07-13 — Sesión 1

### Participantes
- Agente IA (scaffold inicial)

### Actividades
- Creación del scaffold completo del proyecto
- Configuración de harness `.agents/` con protocolo de memoria
- Implementación del pipeline BLPR + Supervision + EasyOCR
- Scaffold frontend React + Vite + Tailwind

### Notas
- El modelo BLPR `blpr-v4yyh/1` se accede via Roboflow Inference API
- Se requiere API key gratuita de Roboflow
- EasyOCR se ejecuta en modo CPU (no requiere GPU)
- Umbral de confianza: 70% (combinada: detección × OCR)
