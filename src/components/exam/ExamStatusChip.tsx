import React from 'react';

interface ExamStatusChipProps {
  status: 'enviado' | 'em_analise_ia' | 'em_revisao_medica' | 'aprovado' | 'devolvido';
  className?: string;
}

const ExamStatusChip: React.FC<ExamStatusChipProps> = ({ status, className = '' }) => {
  const statusConfig = {
    enviado: {
      label: 'Enviado',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-800',
      borderColor: 'border-blue-200'
    },
    em_analise_ia: {
      label: 'Em Análise IA',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-800',
      borderColor: 'border-yellow-200'
    },
    em_revisao_medica: {
      label: 'Em Revisão Médica',
      bgColor: 'bg-orange-100',
      textColor: 'text-orange-800',
      borderColor: 'border-orange-200'
    },
    aprovado: {
      label: 'Aprovado',
      bgColor: 'bg-green-100',
      textColor: 'text-green-800',
      borderColor: 'border-green-200'
    },
    devolvido: {
      label: 'Devolvido',
      bgColor: 'bg-red-100',
      textColor: 'text-red-800',
      borderColor: 'border-red-200'
    }
  };

  const config = statusConfig[status];

  return (
    <span className={`
      inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
      ${config.bgColor} ${config.textColor} ${config.borderColor}
      border ${className}
    `}>
      {config.label}
    </span>
  );
};

export default ExamStatusChip;
