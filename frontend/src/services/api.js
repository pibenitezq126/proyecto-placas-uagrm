import axios from 'axios';

// La URL del backend vendrá de las variables de entorno
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: `${API_BASE}/api/v1`,
});

/**
 * Sube una imagen al backend para analizarla
 * @param {File} file - El archivo de imagen (JPEG/PNG)
 * @returns {Promise<Object>} Resultado del análisis de la placa
 */
export const analyzePlate = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await api.post('/plates/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  
  return response.data;
};

/**
 * Verifica que el backend esté online
 */
export const healthCheck = async () => {
  const response = await api.get('/plates/health');
  return response.data;
};
