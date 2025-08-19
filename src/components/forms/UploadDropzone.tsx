import React, { useState, useCallback } from 'react';
import { UploadProgress } from '../../types';
import KaiButton from '../ui/KaiButton';

interface UploadDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  acceptedFileTypes?: string[];
  maxFileSize?: number; // em bytes
  className?: string;
}

const UploadDropzone: React.FC<UploadDropzoneProps> = ({
  onFilesSelected,
  acceptedFileTypes = ['.dcm', '.zip', '.jpg', '.jpeg', '.png', '.pdf'],
  maxFileSize = 500 * 1024 * 1024, // 500MB
  className = ''
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);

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
    processFiles(files);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    processFiles(files);
  }, []);

  const processFiles = (files: File[]) => {
    const validFiles: File[] = [];
    const newProgress: UploadProgress[] = [];

    files.forEach(file => {
      // Verificar tipo de arquivo
      const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
      const isValidType = acceptedFileTypes.some(type => 
        type.startsWith('.') ? fileExtension === type : file.type.includes(type)
      );

      // Verificar tamanho
      const isValidSize = file.size <= maxFileSize;

      if (isValidType && isValidSize) {
        validFiles.push(file);
        newProgress.push({
          fileName: file.name,
          progress: 0,
          status: 'uploading'
        });
      } else {
        newProgress.push({
          fileName: file.name,
          progress: 0,
          status: 'error',
          error: !isValidType ? 'Tipo de arquivo não suportado' : 'Arquivo muito grande'
        });
      }
    });

    setUploadProgress(prev => [...prev, ...newProgress]);

    if (validFiles.length > 0) {
      // Simular upload progressivo
      validFiles.forEach((file, index) => {
        simulateUpload(index + newProgress.length - validFiles.length);
      });
      
      onFilesSelected(validFiles);
    }
  };

  const simulateUpload = (progressIndex: number) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setUploadProgress(prev => 
          prev.map((item, index) => 
            index === progressIndex 
              ? { ...item, progress: 100, status: 'completed' as const }
              : item
          )
        );
      } else {
        setUploadProgress(prev => 
          prev.map((item, index) => 
            index === progressIndex 
              ? { ...item, progress: Math.round(progress) }
              : item
          )
        );
      }
    }, 200);
  };

  const removeFile = (index: number) => {
    setUploadProgress(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={className}>
      <div
        className={`
          border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200
          ${isDragOver 
            ? 'border-primary-main bg-primary-light/10' 
            : 'border-gray-300 hover:border-primary-main/50'
          }
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="space-y-4">
          <div className="text-6xl text-gray-400">📁</div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Arraste e solte seus arquivos aqui
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              ou clique para selecionar arquivos
            </p>
            <p className="text-xs text-gray-400">
              Tipos aceitos: {acceptedFileTypes.join(', ')} | 
              Tamanho máximo: {formatFileSize(maxFileSize)}
            </p>
          </div>
          
          <KaiButton
            variant="outline"
            size="medium"
            onClick={() => document.getElementById('file-input')?.click()}
          >
            Selecionar Arquivos
          </KaiButton>
          
          <input
            id="file-input"
            type="file"
            multiple
            accept={acceptedFileTypes.join(',')}
            onChange={handleFileInput}
            className="hidden"
          />
        </div>
      </div>

      {/* Lista de arquivos com progresso */}
      {uploadProgress.length > 0 && (
        <div className="mt-6 space-y-3">
          <h4 className="font-medium text-gray-900">Arquivos selecionados:</h4>
          {uploadProgress.map((item, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-900">
                    {item.fileName}
                  </span>
                  {item.status === 'completed' && (
                    <span className="text-green-600 text-xs">✓ Concluído</span>
                  )}
                  {item.status === 'error' && (
                    <span className="text-red-600 text-xs">✗ Erro</span>
                  )}
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  ✕
                </button>
              </div>
              
              {item.status === 'uploading' && (
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-primary-light to-primary-main h-2 rounded-full transition-all duration-300"
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              )}
              
              {item.status === 'error' && (
                <p className="text-red-600 text-xs mt-1">{item.error}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UploadDropzone;
