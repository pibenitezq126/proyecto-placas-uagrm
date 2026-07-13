# SPEC-003: Consulta en Base de Datos (Flujo Existente)

## Descripción
Una vez que el módulo de IA detecta una placa de manera exitosa (o el operador la confirma), el sistema debe verificar si ese vehículo ya está registrado en la base de datos de la UAGRM.

## Responsables
- Integrante 2 (Modelos SQL y endpoints)
- Integrante 3 (UI para mostrar estado de la búsqueda)

## Requerimientos
1. **Modelos DB:** Debe existir la tabla `vehicles` que contiene la columna `license_plate`.
2. **Endpoint de Búsqueda:** `GET /api/v1/vehicles/by-plate/{plate}`.
3. **Respuesta Positiva:** Si la placa existe, devolver los detalles del vehículo y del propietario universitario (`university_persons`).
4. **Respuesta Negativa:** Si no existe, devolver 404 Not Found, lo cual activa el flujo de "Registro Nuevo" (SPEC-004).

## Criterios de Aceptación
- [ ] Una placa guardada en la base de datos es recuperada exitosamente y mostrada en pantalla tras escanearla.
- [ ] Escanear una placa nueva (no en base de datos) muestra el formulario para registrar un vehículo nuevo.
