import React, { useState } from 'react';
import { ExternalExamSubmission, ExternalExamFile } from '../../types';
import KaiButton from '../ui/KaiButton';
import LaudoViewer from './LaudoViewer';

interface MedicalExamDetailsModalProps {
  exam: ExternalExamSubmission;
  examFiles: ExternalExamFile[];
  isOpen: boolean;
  onClose: () => void;
  onViewImage: () => void;
  onStartAIAnalysis: () => void;
}

const MedicalExamDetailsModal: React.FC<MedicalExamDetailsModalProps> = ({
  exam,
  examFiles,
  isOpen,
  onClose,
  onViewImage,
  onStartAIAnalysis
}) => {
  const [showLaudoViewer, setShowLaudoViewer] = useState(false);
  const [selectedLaudo, setSelectedLaudo] = useState<ExternalExamFile | null>(null);
  
  if (!isOpen) return null;

  const handleOpenLaudo = (laudoFile: ExternalExamFile) => {
    setSelectedLaudo(laudoFile);
    setShowLaudoViewer(true);
  };

  const handleCloseLaudo = () => {
    setShowLaudoViewer(false);
    setSelectedLaudo(null);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      enviado: 'bg-blue-500',
      em_analise_ia: 'bg-yellow-500',
      em_revisao_medica: 'bg-orange-500',
      aprovado: 'bg-green-500',
      devolvido: 'bg-red-500'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500';
  };

  const getStatusText = (status: string) => {
    const texts = {
      enviado: 'Enviado',
      em_analise_ia: 'Em Análise IA',
      em_revisao_medica: 'Em Revisão Médica',
      aprovado: 'Aprovado',
      devolvido: 'Devolvido'
    };
    return texts[status as keyof typeof texts] || status;
  };

  const getPainLevelColor = (level: number) => {
    if (level <= 3) return 'bg-green-500';
    if (level <= 6) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case 'dicom':
        return '🏥';
      case 'image':
        return '🖼️';
      case 'pdf':
      case 'laudo':
        return '📄';
      default:
        return '📁';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const imageFiles = examFiles.filter(file => 
    file.fileType === 'image' || file.fileType === 'dicom'
  );
  
  const laudoFiles = examFiles.filter(file => 
    file.fileType === 'pdf'
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Detalhes do Exame</h2>
              <p className="text-gray-600 mt-1">Análise médica completa</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Imagem Principal do Exame */}
          {imageFiles.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Imagem do Exame</h3>
              <div className="bg-gray-100 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center justify-center">
                  <img
                    src={imageFiles[0].url}
                    alt={`Imagem do exame ${exam.examType}`}
                    className="max-w-full max-h-96 object-contain rounded-lg shadow-lg"
                    style={{ maxHeight: '400px' }}
                  />
                </div>
                <div className="mt-3 text-center">
                  <p className="text-sm text-gray-600">
                    {imageFiles[0].fileName} • {formatFileSize(imageFiles[0].fileSize)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Clique em "Visualizar Imagens" para ver em tela cheia
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Status e Informações Básicas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Status do Exame</h3>
                <div className="flex items-center space-x-3">
                  <span className={`inline-flex items-center px-3 py-2 rounded-full text-sm font-medium ${getStatusColor(exam.status)} text-white`}>
                    {getStatusText(exam.status)}
                  </span>
                  <div className="text-sm text-gray-600">
                    Atualizado em {new Date(exam.updatedAt).toLocaleString('pt-BR')}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Nível de Dor</h4>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full ${getPainLevelColor(exam.painLevel)}`}
                      style={{ width: `${(exam.painLevel / 10) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{exam.painLevel}/10</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Informações do Exame</h3>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium text-gray-700">Tipo:</span> {exam.examType}</div>
                  <div><span className="font-medium text-gray-700">Cliente:</span> {exam.clientName}</div>
                  <div><span className="font-medium text-gray-700">Local:</span> {exam.location}</div>
                  <div><span className="font-medium text-gray-700">Data:</span> {new Date(exam.examDate).toLocaleDateString('pt-BR')}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Sintomas e Queixas */}
          {exam.symptoms && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33" />
                </svg>
                Sintomas e Queixas
              </h3>
              <div className="bg-red-50 rounded-xl p-4 border border-red-200">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-red-800 font-medium leading-relaxed">
                      {exam.symptoms}
                    </p>
                    <div className="mt-3 flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-red-700">Nível de Dor:</span>
                        <div className="flex items-center space-x-1">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => (
                            <div
                              key={level}
                              className={`w-3 h-3 rounded-full ${
                                level <= (exam.painLevel || 0) ? 'bg-red-500' : 'bg-red-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-bold text-red-700 ml-2">
                          {exam.painLevel || 0}/10
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Observações Adicionais */}
          {exam.description && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33" />
                </svg>
                Observações Adicionais
              </h3>
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-blue-800 font-medium leading-relaxed">
                      {exam.description}
                    </p>
                    <div className="mt-3 text-sm text-blue-600">
                      <p><span className="font-medium">Tipo de Exame:</span> {exam.examType}</p>
                      <p><span className="font-medium">Local:</span> {exam.location || 'Não informado'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Arquivos do Exame */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Arquivos do Exame</h3>
            
            {/* Imagens e DICOM */}
            {imageFiles.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                  <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                  Imagens Médicas ({imageFiles.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {imageFiles.map((file, index) => (
                    <div key={index} className="bg-green-50 rounded-lg p-3 border border-green-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{getFileIcon(file.fileType)}</span>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{file.fileName}</p>
                            <p className="text-xs text-gray-600">{formatFileSize(file.fileSize)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Laudos em PDF */}
            {laudoFiles.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                  <span className="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
                  Laudos Médicos ({laudoFiles.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {laudoFiles.map((file, index) => (
                    <div key={index} className="bg-purple-50 rounded-lg p-3 border border-purple-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{getFileIcon(file.fileType)}</span>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{file.fileName}</p>
                            <p className="text-xs text-gray-600">{formatFileSize(file.fileSize)}</p>
                          </div>
                        </div>
                        <KaiButton
                          variant="outline"
                          size="small"
                          onClick={() => handleOpenLaudo(file)}
                        >
                          Abrir
                        </KaiButton>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Histórico */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Histórico do Exame</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-blue-900">Exame enviado</p>
                  <p className="text-sm text-blue-700">{new Date(exam.createdAt).toLocaleString('pt-BR')}</p>
                </div>
              </div>

              {exam.status !== 'enviado' && (
                <div className="flex items-center space-x-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-yellow-900">Em análise</p>
                    <p className="text-sm text-yellow-700">Aguardando processamento</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer com Ações */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 rounded-b-2xl">
          <div className="flex flex-col md:flex-row gap-3 md:justify-end">
            <KaiButton
              variant="outline"
              size="medium"
              onClick={onViewImage}
              className="flex items-center justify-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Ver em Tela Cheia
            </KaiButton>

            {exam.status === 'em_analise_ia' && (
              <KaiButton
                variant="primary"
                size="medium"
                onClick={onStartAIAnalysis}
                className="flex items-center justify-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Analisar com IA
              </KaiButton>
            )}

            <KaiButton
              variant="secondary"
              size="medium"
              className="flex items-center justify-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Adicionar Considerações
            </KaiButton>
          </div>
        </div>
      </div>

      {/* Visualizador de Laudo */}
      {selectedLaudo && (
        <LaudoViewer
          isOpen={showLaudoViewer}
          onClose={handleCloseLaudo}
          laudoFileName={selectedLaudo.fileName}
          examType={exam.examType}
          clientName={exam.clientName}
          examDate={exam.examDate}
        />
      )}
    </div>
  );
};

export default MedicalExamDetailsModal;
