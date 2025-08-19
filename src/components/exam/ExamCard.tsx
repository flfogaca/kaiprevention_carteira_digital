import React from 'react';
import { ExternalExamSubmission } from '../../types';
import KaiButton from '../ui/KaiButton';

interface ExamCardProps {
  exam: ExternalExamSubmission;
  onViewDetails: (examId: string) => void;
}

const ExamCard: React.FC<ExamCardProps> = ({ exam, onViewDetails }) => {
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
    if (level <= 2) return 'text-green-600';
    if (level <= 4) return 'text-blue-600';
    if (level <= 6) return 'text-yellow-600';
    if (level <= 8) return 'text-orange-600';
    return 'text-red-600';
  };

  const getPainLevelText = (level: number) => {
    if (level <= 2) return 'Muito Baixa';
    if (level <= 4) return 'Baixa';
    if (level <= 6) return 'Moderada';
    if (level <= 8) return 'Alta';
    return 'Muito Alta';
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

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Header com Status */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">{getExamIcon(exam.examType)}</div>
            <div>
              <h3 className="font-semibold text-gray-900 text-sm leading-tight">
                {exam.examType}
              </h3>
              <p className="text-xs text-gray-500">{exam.clientName}</p>
            </div>
          </div>
          
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(exam.status)} text-white`}>
            {getStatusText(exam.status)}
          </span>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="p-4 space-y-3">
        {/* Informações do Exame */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-gray-500 text-xs">Data do Exame</p>
            <p className="font-medium text-gray-900">
              {new Date(exam.examDate).toLocaleDateString('pt-BR')}
            </p>
          </div>
          
          <div>
            <p className="text-gray-500 text-xs">Local</p>
            <p className="font-medium text-gray-900 truncate" title={exam.location}>
              {exam.location}
            </p>
          </div>
        </div>

        {/* Descrição */}
        <div>
          <p className="text-gray-500 text-xs mb-1">Descrição</p>
          <p className="text-sm text-gray-900 leading-relaxed">
            {exam.description}
          </p>
        </div>

        {/* Sintomas */}
        {exam.symptoms && (
          <div>
            <p className="text-gray-500 text-xs mb-1">Sintomas</p>
            <p className="text-sm text-gray-900 leading-relaxed">
              {exam.symptoms}
            </p>
          </div>
        )}

        {/* Nível de Dor */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-500 text-xs">Nível de Dor</p>
            <span className={`text-sm font-medium ${getPainLevelColor(exam.painLevel)}`}>
              {exam.painLevel}/10 ({getPainLevelText(exam.painLevel)})
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                exam.painLevel <= 2 ? 'bg-green-500' :
                exam.painLevel <= 4 ? 'bg-blue-500' :
                exam.painLevel <= 6 ? 'bg-yellow-500' :
                exam.painLevel <= 8 ? 'bg-orange-500' : 'bg-red-500'
              }`}
              style={{ width: `${(exam.painLevel / 10) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Datas */}
        <div className="grid grid-cols-2 gap-3 text-sm pt-2 border-t border-gray-100">
          <div>
            <p className="text-gray-500 text-xs">Enviado em</p>
            <p className="font-medium text-gray-900">
              {new Date(exam.createdAt).toLocaleDateString('pt-BR')}
            </p>
          </div>
          
          <div>
            <p className="text-gray-500 text-xs">Atualizado em</p>
            <p className="font-medium text-gray-900">
              {new Date(exam.updatedAt).toLocaleDateString('pt-BR')}
            </p>
          </div>
        </div>
      </div>

      {/* Footer com Ações */}
      <div className="p-4 bg-gray-50 border-t border-gray-100">
        <KaiButton
          variant="outline"
          size="small"
          onClick={() => onViewDetails(exam.id)}
          className="w-full"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Ver Detalhes
        </KaiButton>
      </div>
    </div>
  );
};

export default ExamCard;
