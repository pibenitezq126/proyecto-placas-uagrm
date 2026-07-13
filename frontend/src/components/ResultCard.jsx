import { 
  HiOutlineCheckCircle, 
  HiOutlineExclamationTriangle, 
  HiOutlineXCircle,
  HiArrowPath
} from 'react-icons/hi2';

export default function ResultCard({ result, onReset }) {
  if (!result) return null;

  const {
    status,
    detected_plate,
    normalized_plate,
    is_valid_bolivian_format,
    detection_confidence,
    ocr_confidence,
    combined_confidence,
    requires_manual_review,
    annotated_image,
    plate_crop,
    message
  } = result;

  const isError = status === 'ERROR';
  const isLowConfidence = status === 'LOW_CONFIDENCE';
  const isSuccess = status === 'DETECTED';

  // Helper to format confidence as percentage
  const formatConf = (val) => val ? `${(val * 100).toFixed(1)}%` : '0%';

  if (isError) {
    return (
      <div className="w-full max-w-3xl mx-auto bg-slate-800/80 backdrop-blur-xl border border-red-500/30 rounded-2xl p-8 text-center shadow-2xl shadow-red-900/20 animate-fade-in">
        <div className="mx-auto w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
          <HiOutlineXCircle className="w-10 h-10 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Error de Análisis</h2>
        <p className="text-slate-300 mb-8 max-w-md mx-auto">{message || 'No se pudo procesar la imagen.'}</p>
        <button 
          onClick={onReset}
          className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-colors"
        >
          Intentar con otra imagen
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
      {/* Left side: Original Image Annotated */}
      <div className="bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl overflow-hidden flex flex-col shadow-xl">
        <div className="p-4 border-b border-slate-700/50 bg-slate-800/80">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Visión Artificial (Supervision)</h3>
        </div>
        <div className="relative flex-1 min-h-[300px] bg-slate-900/50 p-4 flex items-center justify-center">
          {annotated_image ? (
            <img 
              src={annotated_image} 
              alt="Imagen anotada" 
              className="max-w-full max-h-[400px] object-contain rounded-lg shadow-2xl"
            />
          ) : (
            <p className="text-slate-500">Imagen no disponible</p>
          )}
        </div>
      </div>

      {/* Right side: Data Results */}
      <div className="bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl flex flex-col shadow-xl">
        <div className="p-4 border-b border-slate-700/50 bg-slate-800/80 flex justify-between items-center">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Resultados ALPR</h3>
          
          {/* Status Badge */}
          {isSuccess && (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-bold uppercase border border-green-500/20 shadow-[0_0_10px_rgba(34,197,94,0.2)]">
              <HiOutlineCheckCircle className="w-4 h-4" /> Detectado
            </span>
          )}
          {isLowConfidence && (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400 text-xs font-bold uppercase border border-yellow-500/20 shadow-[0_0_10px_rgba(234,179,8,0.2)]">
              <HiOutlineExclamationTriangle className="w-4 h-4" /> Confianza Baja
            </span>
          )}
        </div>

        <div className="p-6 flex-1 flex flex-col">
          {/* Top section: Plate and Crop */}
          <div className="flex gap-6 mb-8 items-start">
            <div className="flex-1">
              <p className="text-sm text-slate-400 mb-1">Placa Normalizada</p>
              <div className="font-mono text-4xl font-bold text-white tracking-widest bg-slate-900/50 py-3 px-4 rounded-xl border border-slate-700 inline-block shadow-inner">
                {normalized_plate || '---'}
              </div>
              <p className="text-xs text-slate-500 mt-2">Crudo: {detected_plate}</p>
            </div>
            
            {plate_crop && (
              <div className="shrink-0">
                <p className="text-sm text-slate-400 mb-1">Recorte (Crop)</p>
                <div className="bg-slate-900/50 p-2 rounded-xl border border-slate-700 h-[72px] flex items-center justify-center min-w-[120px]">
                  <img src={plate_crop} alt="Crop placa" className="max-h-full object-contain rounded" />
                </div>
              </div>
            )}
          </div>

          {/* Metrics Section */}
          <div className="space-y-5 mb-8 flex-1">
            <ConfidenceBar label="Confianza Detección (YOLO)" value={detection_confidence} />
            <ConfidenceBar label="Confianza Lectura (OCR)" value={ocr_confidence} />
            <ConfidenceBar 
              label="Confianza Combinada" 
              value={combined_confidence} 
              isPrimary={true}
              warningThreshold={0.7}
            />
            
            <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
              <span className="text-slate-300">Formato Boliviano Válido:</span>
              {is_valid_bolivian_format ? (
                <span className="flex items-center gap-1.5 text-green-400 font-medium">
                  <HiOutlineCheckCircle className="w-5 h-5" /> Sí
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-red-400 font-medium">
                  <HiOutlineXCircle className="w-5 h-5" /> No (Rechazado)
                </span>
              )}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 mt-auto">
            {requires_manual_review && (
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 mb-4 flex items-start gap-3">
                <HiOutlineExclamationTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                <p className="text-sm text-yellow-200/80">
                  La confianza del escaneo es inferior al 70%. Se requiere confirmación manual del operador antes de continuar.
                </p>
              </div>
            )}
            
            <div className="flex gap-3">
              <button 
                onClick={onReset}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-colors w-full"
              >
                <HiArrowPath className="w-5 h-5" /> Nuevo Escaneo
              </button>
              
              {!isError && (
                <button className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium shadow-lg shadow-blue-500/20 transition-colors w-full disabled:opacity-50 disabled:cursor-not-allowed">
                  {requires_manual_review ? 'Corregir / Validar' : 'Consultar BD'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Subcomponent for progress bars
function ConfidenceBar({ label, value, isPrimary = false, warningThreshold = 0 }) {
  const percentage = value ? value * 100 : 0;
  const isWarning = warningThreshold > 0 && value < warningThreshold;
  
  let barColor = 'bg-slate-500';
  if (isPrimary) {
    barColor = isWarning ? 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]' : 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]';
  } else {
    barColor = 'bg-blue-500';
  }

  return (
    <div>
      <div className="flex justify-between mb-1.5">
        <span className={`text-sm ${isPrimary ? 'text-white font-medium' : 'text-slate-400'}`}>{label}</span>
        <span className={`text-sm font-mono ${isPrimary ? 'text-white' : 'text-slate-300'}`}>
          {percentage.toFixed(1)}%
        </span>
      </div>
      <div className="w-full bg-slate-900/50 rounded-full h-2.5 border border-slate-700/50 overflow-hidden">
        <div 
          className={`h-2.5 rounded-full transition-all duration-1000 ease-out ${barColor}`} 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
