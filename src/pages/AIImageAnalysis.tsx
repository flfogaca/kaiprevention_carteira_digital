import React, { useState } from 'react';
import ImageUploadArea from '../components/ai-analysis/ImageUploadArea';
import MedicalImageViewer from '../components/ai-analysis/MedicalImageViewer';
import RealTimeAIAnalysis from '../components/ai-analysis/RealTimeAIAnalysis';
import KaiButton from '../components/ui/KaiButton';
import { DetectedImageType } from '../components/ai-analysis/ImageTypeDetector';

const AIImageAnalysis: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [showViewer, setShowViewer] = useState(false);
  const [detectedImageType, setDetectedImageType] = useState<DetectedImageType | null>(null);

  const handleImageSelected = (file: File) => {
    setSelectedImage(file);
    setAnalysisResults(null);
    setIsAnalyzing(false);
    setDetectedImageType(null);
  };

  const handleTypeDetected = (detectedType: DetectedImageType) => {
    setDetectedImageType(detectedType);
  };

  const handleStartAnalysis = () => {
    if (selectedImage) {
      setIsAnalyzing(true);
      setAnalysisResults(null);
    }
  };

  const handleAnalysisComplete = (results: any) => {
    setAnalysisResults(results);
    setIsAnalyzing(false);
  };

  const handleViewImage = () => {
    setShowViewer(true);
  };

  const handleCloseViewer = () => {
    setShowViewer(false);
  };

  const resetAll = () => {
    setSelectedImage(null);
    setIsAnalyzing(false);
    setAnalysisResults(null);
    setShowViewer(false);
    setDetectedImageType(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-light to-primary-main bg-clip-text text-transparent">
                Análise de Imagens com IA
              </h1>
              <p className="text-gray-600 mt-2 text-lg">
                Upload, visualização e análise inteligente de imagens médicas
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <KaiButton
                variant="outline"
                size="medium"
                onClick={resetAll}
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Nova Análise
              </KaiButton>
              
              {selectedImage && (
                <KaiButton
                  variant="secondary"
                  size="medium"
                  onClick={handleViewImage}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Visualizar
                </KaiButton>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Coluna Esquerda - Upload e Visualização */}
          <div className="space-y-6">
            {/* Área de Upload */}
            <ImageUploadArea
              onImageSelected={handleImageSelected}
              onTypeDetected={handleTypeDetected}
            />

            {/* Botão de Análise */}
            {selectedImage && !isAnalyzing && !analysisResults && (
              <div className="text-center">
                <KaiButton
                  variant="cta"
                  size="large"
                  onClick={handleStartAnalysis}
                  className="min-w-[300px] bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 shadow-xl"
                >
                  <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Iniciar Análise com IA
                </KaiButton>
              </div>
            )}

            {/* Informações da Imagem */}
            {selectedImage && (
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Informações da Imagem</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nome do arquivo:</span>
                    <span className="font-medium text-gray-900">{selectedImage.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tamanho:</span>
                    <span className="font-medium text-gray-900">
                      {(selectedImage.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tipo:</span>
                    <span className="font-medium text-gray-900">{selectedImage.type || 'Não identificado'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Última modificação:</span>
                    <span className="font-medium text-gray-900">
                      {new Date(selectedImage.lastModified).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  
                  {/* Tipo Detectado */}
                  {detectedImageType && (
                    <div className="pt-3 border-t border-gray-200">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Tipo detectado:</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{detectedImageType.icon}</span>
                          <span className="font-medium text-gray-900">
                            {detectedImageType.modality} - {detectedImageType.bodyPart}
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 text-right">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${detectedImageType.color}`}>
                          {Math.round(detectedImageType.confidence * 100)}% confiança
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Coluna Direita - Análise da IA */}
          <div className="space-y-6">
            {/* Análise em Tempo Real */}
            <RealTimeAIAnalysis
              isAnalyzing={isAnalyzing}
              onAnalysisComplete={handleAnalysisComplete}
            />

            {/* Resultados da Análise */}
            {analysisResults && (
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Resultados da Análise</h3>
                <div className="space-y-4">
                  {/* Resumo */}
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-2">Resumo da IA:</h4>
                    <p className="text-blue-800 text-sm">{analysisResults.summary}</p>
                  </div>

                  {/* Achados */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Achados Identificados:</h4>
                    <div className="space-y-2">
                      {analysisResults.findings.map((finding: string, index: number) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">{finding}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Flags */}
                  {analysisResults.flags.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Flags:</h4>
                      <div className="flex flex-wrap gap-2">
                        {analysisResults.flags.map((flag: string, index: number) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200"
                          >
                            {flag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Ações */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <KaiButton
                      variant="outline"
                      size="medium"
                      className="flex-1"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Salvar Relatório
                    </KaiButton>
                    
                    <KaiButton
                      variant="primary"
                      size="medium"
                      className="flex-1"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      Compartilhar
                    </KaiButton>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal do Visualizador */}
      {showViewer && selectedImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-6xl max-h-[90vh] overflow-hidden">
            <MedicalImageViewer
              imageUrl={URL.createObjectURL(selectedImage)}
              fileName={selectedImage.name}
              fileSize={selectedImage.size}
              onClose={handleCloseViewer}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AIImageAnalysis;
