# Sistema de Lector de Placas (ALPR) - MVP Alpha

Bienvenido al repositorio del proyecto de Lectura de Placas para la UAGRM. Este proyecto utiliza un motor de Inteligencia Artificial compuesto por **YOLOv8** (vía Roboflow), **Supervision** para manipulación geométrica y **EasyOCR** para extracción de texto.

---

## 🚀 Requisitos Previos
Para correr este proyecto en tu máquina necesitas:
- **Node.js** (v18+) y **npm**
- **Python** (v3.10+)

---

## ⚙️ Instalación y Ejecución

### 1. Levantar el Backend (FastAPI + IA)
El backend es el motor del proyecto. Se encarga de procesar la imagen y extraer la placa.

```bash
cd backend
# 1. Crear entorno virtual
python -m venv venv

# 2. Activar entorno virtual
# En Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# En Mac/Linux:
source venv/bin/activate

# 3. Instalar dependencias
pip install -r requirements.txt

# 4. Levantar el servidor
uvicorn app.main:app --reload
```
> **Nota:** La primera vez que levantes el servidor, `EasyOCR` descargará los modelos de IA de lectura de texto (aprox. 20MB). Demorará unos minutos dependiendo de tu internet. El servidor estará escuchando en `http://localhost:8000`.

### 2. Levantar el Frontend (React)
El frontend es la interfaz gráfica donde subimos la foto.

```bash
cd frontend

# 1. Instalar dependencias (solo la primera vez)
npm install

# 2. Levantar servidor de desarrollo
npm run dev
```
> La interfaz estará disponible en `http://localhost:5173`.

---

## 📋 Tareas Asignadas por Roles (Delegación)

Revisa la carpeta `.agents/specs/` para ver los requerimientos detallados.

- **🧑‍💻 Integrante 1 (IA & Visión):** 
  - El `.env` actual del backend apunta a un modelo genérico de Roboflow (`license-plate-recognition-rxg4e/4`).
  - **Tu tarea:** Tomar el dataset `blpr-v4yyh` en Roboflow, entrenar un modelo funcional específico para Bolivia, y luego actualizar el ID en el `.env`.
- **🧑‍💻 Integrante 2 (Backend & BD):** 
  - En desarrollo: Diseño de ORM y endpoints CRUD para registrar los vehículos (PostgreSQL).
- **🧑‍💻 Integrante 3 (Frontend):** 
  - **Tu tarea:** Probar la subida de imagen. Una vez testeado, debes construir el Formulario de "Registro de Nuevo Vehículo" (UI) para cuando la placa no exista en la BD.
- **🧑‍💻 Integrante 4 (Harness & DevOps):** 
  - **Tu tarea:** Mantener la integridad de los documentos `.agents` y preparar el Dockerfile para el despliegue a producción.

---
*Documento generado bajo arquitectura Harness Engineering.*
