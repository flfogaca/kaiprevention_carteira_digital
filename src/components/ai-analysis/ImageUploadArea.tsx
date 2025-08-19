import React, { useState, useCallback } from 'react';
import KaiButton from '../ui/KaiButton';
import ImageTypeDetector, { DetectedImageType } from './ImageTypeDetector';

interface ImageUploadAreaProps {
  onImageSelected: (file: File) => void;
  onFilesSelected?: (files: File[]) => void;
  onTypeDetected?: (detectedType: DetectedImageType) => void;
  className?: string;
}

const ImageUploadArea: React.FC<ImageUploadAreaProps> = ({ 
  onImageSelected, 
  onTypeDetected,
  className = '' 
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [detectedType, setDetectedType] = useState<DetectedImageType | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        processImage(file);
      }
    }
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      processImage(files[0]);
    }
  }, []);

  const processImage = (file: File) => {
    setSelectedImage(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    onImageSelected(file);
  };

  const handleTypeDetected = (type: DetectedImageType) => {
    setDetectedType(type);
    if (onTypeDetected) {
      onTypeDetected(type);
    }
  };

  const handleCameraCapture = () => {
    // Simulação de captura de câmera
    console.log('Abrir câmera para captura');
  };

  const removeImage = () => {
    setSelectedImage(null);
    setPreviewUrl('');
    setDetectedType(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Área de Upload */}
      <div
        className={`
          relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300
          ${isDragOver 
            ? 'border-primary-main bg-gradient-to-br from-primary-light/20 to-primary-main/10 shadow-lg' 
            : 'border-gray-300 hover:border-primary-main/50 hover:shadow-md'
          }
          ${selectedImage ? 'bg-gradient-to-br from-green-50 to-blue-50' : ''}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {!selectedImage ? (
          <div className="space-y-6">
            {/* Ícone Principal */}
            <div className="text-7xl text-gray-400 mb-4">📷</div>
            
            {/* Texto Principal */}
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-gray-900">
                Análise de Imagem com IA
              </h3>
              <p className="text-lg text-gray-600 max-w-md mx-auto">
                Faça upload de uma imagem médica para análise inteligente
              </p>
              <p className="text-sm text-gray-500">
                Tamanho máximo: 64MB | Formatos: JPG, PNG, DICOM
              </p>
            </div>

            {/* Botões de Ação */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <KaiButton
                variant="primary"
                size="large"
                onClick={() => document.getElementById('image-input')?.click()}
                className="min-w-[200px]"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                Meu Computador
              </KaiButton>
              
              <KaiButton
                variant="outline"
                size="large"
                onClick={handleCameraCapture}
                className="min-w-[200px]"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Câmera
              </KaiButton>
            </div>

            {/* Input Hidden */}
            <input
              id="image-input"
              type="file"
              accept="image/*,.dcm"
              onChange={handleFileInput}
              className="hidden"
            />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Preview da Imagem */}
            <div className="relative inline-block">
              <img
                src={previewUrl}
                alt="Preview"
                className="max-w-full h-64 object-contain rounded-lg shadow-lg border-4 border-white"
              />
              
              {/* Botão Remover */}
              <button
                onClick={removeImage}
                className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors duration-200 shadow-lg"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Informações do Arquivo */}
            <div className="text-center">
              <p className="text-lg font-semibold text-gray-900">{selectedImage.name}</p>
              <p className="text-sm text-gray-600">
                {(selectedImage.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>

            {/* Detecção Automática de Tipo */}
            {selectedImage && (
              <ImageTypeDetector
                fileName={selectedImage.name}
                fileType={selectedImage.type}
                onTypeDetected={handleTypeDetected}
              />
            )}

            {/* Exibição do Tipo Detectado */}
            {detectedType && (
              <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{detectedType.icon}</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{detectedType.modality}</h4>
                      <p className="text-sm text-gray-600">{detectedType.bodyPart}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${detectedType.color}`}>
                      {Math.round(detectedType.confidence * 100)}% confiança
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-700">{detectedType.description}</p>
              </div>
            )}

            {/* Botão de Análise */}
            <div className="flex justify-center">
              <KaiButton
                variant="cta"
                size="large"
                className="min-w-[200px] bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Analisar com IA
              </KaiButton>
            </div>
          </div>
        )}
      </div>

      {/* Powered by AI */}
                <div className="text-center">
            <div className="inline-flex items-center space-x-2 text-sm text-gray-500">
              <div className="w-5 h-5 bg-gradient-to-r from-primary-light to-primary-main rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">AI</span>
              </div>
              <span>Powered by KaiPrevention AI</span>
            </div>
          </div>
    </div>
  );
};

export default ImageUploadArea;
