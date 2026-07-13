# SOUL — Reglas Inmutables de Negocio

> Este archivo contiene las reglas de negocio que NUNCA cambian, independientemente de la fase del proyecto.

## Roles del Sistema

### Operador
- Persona autorizada para usar el sistema de escaneo de placas.
- Puede subir imágenes, ejecutar detecciones, confirmar/corregir lecturas de baja confianza.
- Puede registrar vehículos nuevos (solo si el propietario tiene código universitario validado).
- NO puede crear otros usuarios ni modificar configuración del sistema.

### Administrador
- Todo lo que puede hacer un Operador.
- Además: gestionar usuarios, personas universitarias, y configuración del sistema.

### Estudiante / Docente / Administrativo (university_person)
- NO son usuarios del sistema. Son registros en la tabla `university_persons`.
- Su código universitario es requisito para vincular un vehículo.
- Tipos: `STUDENT`, `TEACHER`, `ADMINISTRATIVE`.

## Regla de Oro: Validación Universitaria Obligatoria

```
Para registrar un vehículo:
1. Se detecta la placa (pipeline IA)
2. Se verifica que la placa NO exista ya en el sistema
3. Se solicita el código universitario del propietario
4. Se valida que el código exista en university_persons con status ACTIVE
5. SOLO ENTONCES se permite el registro del vehículo
```

**Violación de esta regla = error crítico del sistema.**

## Regla de Confianza OCR

```
confianza_combinada = confianza_detección × confianza_OCR

Si confianza_combinada >= 0.70:
    → status: DETECTED (se puede proceder automáticamente)
    
Si confianza_combinada < 0.70:
    → status: LOW_CONFIDENCE
    → El operador DEBE revisar manualmente
    → El operador puede:
        a) Confirmar la lectura del OCR como correcta
        b) Corregir la placa manualmente
        c) Descartar el escaneo
```

## Estados de Escaneo (Máquina de Estados)

```
DETECTED            → Placa detectada con buena confianza (≥70%)
LOW_CONFIDENCE      → Placa detectada con baja confianza (<70%)
MANUAL_CONFIRMATION → Operador confirmó lectura de baja confianza
REGISTERED          → Placa encontrada en BD (vehículo ya registrado)
NOT_REGISTERED      → Placa no encontrada en BD
REGISTERED_MANUAL   → Placa registrada manualmente tras confirmar OCR
ERROR               → Error durante el análisis
```

## Formato de Placa Boliviana

- Patrón: 4 dígitos + 3 letras mayúsculas
- Regex: `/^\d{4}[A-Z]{3}$/`
- Ejemplo válido: `1234ABC`, `5678DEF`
- Ejemplo inválido: `ABC1234`, `123AB`, `1234ABCD`
- Colores: texto azul sobre fondo blanco (estándar)
- Variantes: fondo azul (eléctricos), fondo verde (flex fuel)
