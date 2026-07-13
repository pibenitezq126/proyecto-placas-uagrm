import { useState, useCallback } from 'react';
import { HiOutlineCloudArrowUp, HiOutlinePhoto } from 'react-icons/hi2';

export default function UploadZone({ onUpload, isLoading }) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, []);

  const handleDragOut = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    // Validate file type
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      alert('Solo se permiten imágenes JPEG o PNG');
      return;
    }
    
    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('El archivo es demasiado grande (máx 5MB)');
      return;
    }

    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
  };

  const handleAnalyze = () => {
    if (selectedFile) {
      onUpload(selectedFile);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreview(null);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div 
        className={`relative flex flex-col items-center justify-center w-full h-80 rounded-2xl border-2 border-dashed transition-all duration-300 ease-in-out
          ${isDragging ? 'border-blue-500 bg-blue-500/10 scale-[1.02]' : 'border-slate-600 bg-slate-800/50 hover:bg-slate-800/80 hover:border-slate-500'}
          ${preview ? 'border-none p-0 overflow-hidden shadow-2xl shadow-blue-900/20' : 'p-6'}
        `}
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {preview ? (
          <div className="relative w-full h-full group">
            <img 
              src={preview} 
              alt="Preview" 
              className="w-full h-full object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
            />
            {isLoading && (
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center z-10">
                <div className="w-16 h-16 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin"></div>
                <p className="mt-4 text-blue-400 font-medium text-lg">Analizando con IA...</p>
              </div>
            )}
            {!isLoading && (
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white font-medium mb-4 truncate">{selectedFile?.name}</p>
                <div className="flex gap-4">
                  <button 
                    onClick={handleClear}
                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
                  >
                    Cambiar Imagen
                  </button>
                  <button 
                    onClick={handleAnalyze}
                    className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium shadow-lg shadow-blue-500/30 transition-colors"
                  >
                    Analizar Placa Ahora
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className={`p-4 bg-slate-700/50 rounded-full mb-4 text-slate-300 transition-colors ${isDragging ? 'text-blue-400 bg-blue-500/20' : ''}`}>
              <HiOutlineCloudArrowUp className="w-10 h-10" />
            </div>
            <p className="mb-2 text-xl font-semibold text-slate-200">
              {isDragging ? 'Suelta la imagen aquí' : 'Haz clic o arrastra una imagen'}
            </p>
            <p className="text-sm text-slate-400 mb-6 text-center max-w-sm">
              Sube una foto clara de un vehículo para extraer su placa boliviana mediante Inteligencia Artificial.
            </p>
            <div className="flex text-sm text-slate-500 gap-4">
              <span className="flex items-center gap-1"><HiOutlinePhoto /> JPEG, PNG</span>
              <span>•</span>
              <span>Max 5MB</span>
            </div>
            
            <input 
              id="file-upload" 
              type="file" 
              className="hidden" 
              accept="image/jpeg, image/png"
              onChange={handleFileChange}
            />
            <button 
              onClick={() => document.getElementById('file-upload').click()}
              className="absolute inset-0 w-full h-full cursor-pointer opacity-0"
              aria-label="Upload file"
            />
          </>
        )}
      </div>
    </div>
  );
}
