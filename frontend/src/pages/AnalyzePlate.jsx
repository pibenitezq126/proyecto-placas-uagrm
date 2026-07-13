import { useState } from 'react';
import Layout from '../components/Layout';
import UploadZone from '../components/UploadZone';
import ResultCard from '../components/ResultCard';
import { analyzePlate } from '../services/api';

export default function AnalyzePlate() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUpload = async (file) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const data = await analyzePlate(file);
      setResult(data);
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.detail || 'Error al conectar con el servidor ALPR';
      setResult({
        status: 'ERROR',
        message: errorMsg
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto flex flex-col h-full">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Reconocimiento de Placas (ALPR)</h2>
          <p className="text-slate-400">
            Sube una imagen para identificar la placa vehicular boliviana usando el modelo de inteligencia artificial BLPR.
          </p>
        </div>

        <div className="flex-1 flex flex-col">
          {!result ? (
            <div className="flex-1 flex items-center justify-center animate-fade-in pb-20">
              <UploadZone onUpload={handleUpload} isLoading={isLoading} />
            </div>
          ) : (
            <div className="flex-1 animate-fade-in pb-10">
              <ResultCard result={result} onReset={handleReset} />
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
