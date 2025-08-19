import React from 'react';
import { AIPrelab } from '../../types';

interface AIInsightChipProps {
  aiPrelab: AIPrelab;
  className?: string;
}

const AIInsightChip: React.FC<AIInsightChipProps> = ({ aiPrelab, className = '' }) => {
  const getFlagColor = (flag: string) => {
    const flagColors: { [key: string]: string } = {
      'achado_suspeito': 'bg-red-100 text-red-800 border-red-200',
      'urgente': 'bg-orange-100 text-orange-800 border-orange-200',
      'hernia_discal': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'compressao_radicular': 'bg-blue-100 text-blue-800 border-blue-200',
      'normal': 'bg-green-100 text-green-800 border-green-200'
    };
    
    return flagColors[flag] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getFlagLabel = (flag: string) => {
    const flagLabels: { [key: string]: string } = {
      'achado_suspeito': 'Achado Suspeito',
      'urgente': 'Urgente',
      'hernia_discal': 'Hérnia Discal',
      'compressao_radicular': 'Compressão Radicular',
      'normal': 'Normal'
    };
    
    return flagLabels[flag] || flag;
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600';
    if (confidence >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceText = (confidence: number) => {
    if (confidence >= 0.8) return 'Alta';
    if (confidence >= 0.6) return 'Média';
    return 'Baixa';
  };

  return (
    <div className={`bg-white rounded-xl border border-gray-200 p-6 ${className}`}>
      {/* Header com confiança */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-primary-light to-primary-main rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">AI</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900">
            Análise de IA
          </h3>
        </div>
        
        <div className="text-right">
          <div className={`text-sm font-medium ${getConfidenceColor(aiPrelab.confidence)}`}>
            Confiança: {getConfidenceText(aiPrelab.confidence)}
          </div>
          <div className="text-xs text-gray-500">
            {Math.round(aiPrelab.confidence * 100)}%
          </div>
        </div>
      </div>

      {/* Resumo */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Resumo:</h4>
        <p className="text-sm text-gray-900 leading-relaxed">
          {aiPrelab.summary}
        </p>
      </div>

      {/* Achados */}
      {aiPrelab.findings.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Achados:</h4>
          <ul className="space-y-1">
            {aiPrelab.findings.map((finding, index) => (
              <li key={index} className="text-sm text-gray-900 flex items-start">
                <span className="text-primary-main mr-2">•</span>
                {finding}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Flags */}
      {aiPrelab.flags.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Flags:</h4>
          <div className="flex flex-wrap gap-2">
            {aiPrelab.flags.map((flag, index) => (
              <span
                key={index}
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getFlagColor(flag)}`}
              >
                {getFlagLabel(flag)}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
        <div className="flex items-start">
          <div className="text-yellow-600 mr-2 mt-0.5">⚠️</div>
          <p className="text-xs text-yellow-800 leading-relaxed">
            <strong>Importante:</strong> {aiPrelab.disclaimer}
          </p>
        </div>
      </div>

      {/* Timestamp */}
      <div className="text-xs text-gray-500 text-center mt-4 pt-3 border-t border-gray-100">
        Gerado em: {new Date(aiPrelab.generatedAt).toLocaleString('pt-BR')}
      </div>
    </div>
  );
};

export default AIInsightChip;
