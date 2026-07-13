# SPEC-004: Registro de Vehículo y Validación Universitaria

## Descripción
Flujo que permite a un operador registrar un vehículo detectado por el ALPR que aún no existe en el sistema. Este flujo contiene la Regla de Oro de negocio: ningún vehículo se registra sin estar atado a un código universitario válido.

## Responsables
- Integrante 2 (Backend de registro y validación)
- Integrante 3 (Frontend del formulario de registro y validación interactiva)

## Requerimientos
1. **Paso Previo:** La placa fue detectada por IA (SPEC-002) y no existe en BD (SPEC-003).
2. **Validación Universitaria:**
   - El operador ingresa un código universitario (Ej: Registro de Estudiante o Código de Docente).
   - Llamar a `GET /api/v1/university-persons/validate/{code}`.
   - Si es válido y activo, mostrar los datos de la persona.
   - Si no es válido, bloquear el registro de vehículo.
3. **Registro:**
   - Una vez validada la persona, habilitar el botón para Guardar Vehículo.
   - Llamar a `POST /api/v1/vehicles` adjuntando la placa y el ID de la persona.

## Criterios de Aceptación
- [ ] Es imposible guardar un vehículo en la base de datos sin un ID válido de `university_person`.
- [ ] El frontend muestra claramente al operador si el código universitario consultado pertenece a un Estudiante, Docente o Administrativo.
