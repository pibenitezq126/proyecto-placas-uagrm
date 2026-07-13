# SPEC-002: Detección y Lectura de Placas (IA)

## Descripción
Módulo central de Inteligencia Artificial que procesa una imagen para localizar la placa vehicular, extraerla y leer sus caracteres alfanuméricos de acuerdo al formato boliviano.

## Responsables
- Integrante 1 (Desarrollo IA: YOLOv8, Supervision, OCR)
- Integrante 2 (Integración en endpoint de FastAPI)
- Integrante 3 (UI de subida y visualización)

## Requerimientos
1. **Modelo:** Utilizar modelo pre-entrenado (Roboflow `blpr-v4yyh/1`) o YOLOv8 entrenado localmente.
2. **Procesamiento:** 
   - Detectar bounding box usando el modelo.
   - Usar `supervision` para extraer el "crop" de la placa.
   - Pasar el crop por `EasyOCR`.
3. **Reglas de Negocio:**
   - Normalizar la lectura (quitar espacios, puntos, guiones).
   - Calcular la Confianza Combinada = Confianza Detección × Confianza OCR.
   - Si Confianza Combinada < 0.70, el estado es `LOW_CONFIDENCE` (requiere validación manual).
   - Validar que el texto final cumpla la regex `/^\d{4}[A-Z]{3}$/`.

## Criterios de Aceptación
- [ ] Subir una imagen con placa clara devuelve el texto correcto y estado `DETECTED`.
- [ ] El frontend renderiza la imagen anotada con el bounding box provisto por el backend.
- [ ] Imágenes borrosas devuelven estado `LOW_CONFIDENCE` y una advertencia visual en el frontend.
