import React from 'react';
import { ExternalExamSubmission, ExternalExamFile } from '../../types';
import KaiButton from '../ui/KaiButton';

interface ExamDetailsModalProps {
  exam: ExternalExamSubmission;
  examFile?: ExternalExamFile;
  examFiles?: ExternalExamFile[];
  isOpen: boolean;
  onClose: () => void;
}

const ExamDetailsModal: React.FC<ExamDetailsModalProps> = ({
  exam,
  examFile,
  examFiles = [],
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  // Separar imagens e laudos
  const imageFiles = examFiles.filter(file => file.fileType === 'image' || file.fileType === 'dicom');
  const laudoFiles = examFiles.filter(file => file.fileType === 'pdf');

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

  const getPainLevelText = (level: number) => {
    if (level <= 2) return 'Muito Baixa';
    if (level <= 4) return 'Baixa';
    if (level <= 6) return 'Moderada';
    if (level <= 8) return 'Alta';
    return 'Muito Alta';
  };

  const getPainLevelColor = (level: number) => {
    if (level <= 2) return 'text-green-600';
    if (level <= 4) return 'text-blue-600';
    if (level <= 6) return 'text-yellow-600';
    if (level <= 8) return 'text-orange-600';
    return 'text-red-600';
  };

  const getExamIcon = (examType: string) => {
    const type = examType.toLowerCase();
    if (type.includes('tomografia') || type.includes('tc') || type.includes('ct')) return '🔬';
    if (type.includes('ressonancia') || type.includes('rm') || type.includes('mri')) return '🧲';
    if (type.includes('radiografia') || type.includes('rx')) return '📷';
    if (type.includes('ecocardio') || type.includes('eco')) return '❤️';
    if (type.includes('ultrassom') || type.includes('us')) return '🌊';
    if (type.includes('mamografia')) return '🫂';
    return '📋';
  };

  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case 'dicom': return '🔬';
      case 'image': return '📷';
      case 'pdf': return '📄';
      default: return '📁';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-primary-light to-primary-main text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-4xl">{getExamIcon(exam.examType)}</div>
              <div>
                <h2 className="text-2xl font-bold">{exam.examType}</h2>
                <p className="text-primary-100">Cliente: {exam.clientName}</p>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-6 space-y-6">
          {/* Status e Informações Principais */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Status */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Status do Exame</h3>
              <div className="flex items-center space-x-3">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(exam.status)} text-white`}>
                  {getStatusText(exam.status)}
                </span>
                <span className="text-sm text-gray-600">
                  Atualizado em {formatDate(exam.updatedAt)}
                </span>
              </div>
            </div>

            {/* Nível de Dor */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Nível de Dor</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Intensidade</span>
                  <span className={`font-medium ${getPainLevelColor(exam.painLevel)}`}>
                    {exam.painLevel}/10 ({getPainLevelText(exam.painLevel)})
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-300 ${
                      exam.painLevel <= 2 ? 'bg-green-500' :
                      exam.painLevel <= 4 ? 'bg-blue-500' :
                      exam.painLevel <= 6 ? 'bg-yellow-500' :
                      exam.painLevel <= 8 ? 'bg-orange-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${(exam.painLevel / 10) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Informações do Exame */}
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-4">Informações do Exame</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-blue-700 mb-1">Data do Exame</p>
                <p className="font-medium text-blue-900">
                  {new Date(exam.examDate).toLocaleDateString('pt-BR')}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-blue-700 mb-1">Local</p>
                <p className="font-medium text-blue-900">{exam.location}</p>
              </div>
              
              <div className="md:col-span-2">
                <p className="text-sm text-blue-700 mb-1">Descrição</p>
                <p className="font-medium text-blue-900">{exam.description}</p>
              </div>
            </div>
          </div>

          {/* Sintomas e Queixas */}
          {exam.symptoms && (
            <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
              <h3 className="font-semibold text-yellow-900 mb-4">Sintomas e Queixas</h3>
              <p className="text-yellow-800 leading-relaxed">{exam.symptoms}</p>
            </div>
          )}

          {/* Arquivos do Exame */}
          <div className="space-y-4">
            {/* Imagens */}
            {imageFiles.length > 0 && (
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h3 className="font-semibold text-green-900 mb-4">Imagens do Exame</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {imageFiles.map((file, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 border border-green-200">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="text-2xl">{getFileIcon(file.fileType)}</div>
                        <div className="flex-1">
                          <p className="font-medium text-green-900 text-sm">{file.fileName}</p>
                          <p className="text-xs text-green-700">{formatFileSize(file.fileSize)}</p>
                        </div>
                      </div>
                      <p className="text-xs text-green-600">
                        Enviado em {formatDate(file.uploadedAt)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Laudos */}
            {laudoFiles.length > 0 && (
              <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                <h3 className="font-semibold text-purple-900 mb-4">Laudos Médicos</h3>
                <div className="space-y-3">
                  {laudoFiles.map((file, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 border border-purple-200">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">📄</div>
                        <div className="flex-1">
                          <p className="font-medium text-purple-900">{file.fileName}</p>
                          <p className="text-sm text-purple-700">{formatFileSize(file.fileSize)}</p>
                          <p className="text-xs text-purple-600">
                            Enviado em {formatDate(file.uploadedAt)}
                          </p>
                        </div>
                        <KaiButton
                          variant="outline"
                          size="small"
                          onClick={() => window.open(file.url, '_blank')}
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Abrir
                        </KaiButton>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Histórico de Atualizações */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Histórico</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Exame enviado</p>
                  <p className="text-xs text-gray-600">{formatDate(exam.createdAt)}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Última atualização</p>
                  <p className="text-xs text-gray-600">{formatDate(exam.updatedAt)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Ações */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
            <KaiButton
              variant="outline"
              size="large"
              onClick={onClose}
              className="flex-1"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Fechar
            </KaiButton>
            
            {imageFiles.length > 0 && (
              <KaiButton
                variant="secondary"
                size="large"
                className="flex-1"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Visualizar Imagens
              </KaiButton>
            )}
            
            <KaiButton
              variant="primary"
              size="large"
              className="flex-1"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Baixar Todos
            </KaiButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamDetailsModal;
