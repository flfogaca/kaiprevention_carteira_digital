import React, { useEffect, useState } from 'react';

interface RealTimeAIAnalysisProps {
  isAnalyzing: boolean;
  onAnalysisComplete: (results: any) => void;
  examType?: string;
}

const RealTimeAIAnalysis: React.FC<RealTimeAIAnalysisProps> = ({ 
  isAnalyzing, 
  onAnalysisComplete,
  examType = 'Radiografia'
}) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  const [analysisSteps] = useState([
    '🚀 Inicializando análise de IA...',
    '📊 Carregando modelo de diagnóstico avançado...',
    '🔍 Processando imagem médica em alta resolução...',
    '🫀 Analisando estruturas anatômicas detalhadamente...',
    '🔬 Identificando padrões radiológicos complexos...',
    '📋 Gerando relatório preliminar estruturado...',
    '✅ Finalizando análise e preparando resultados...'
  ]);

  const simulateAnalysis = () => {
    let currentProgress = 0;
    let stepIndex = 0;

    // Progresso mais lento e controlado para apresentações
    const interval = setInterval(() => {
      // Progresso mais suave e previsível
      const stepProgress = 100 / analysisSteps.length;
      const targetProgress = (stepIndex + 1) * stepProgress;
      
      if (currentProgress < targetProgress) {
        // Progresso gradual dentro de cada etapa
        currentProgress += 0.8; // Progresso mais lento
      } else {
        // Avançar para próxima etapa
        stepIndex = Math.min(stepIndex + 1, analysisSteps.length - 1);
        setCurrentStep(analysisSteps[stepIndex]);
        
        if (stepIndex >= analysisSteps.length - 1) {
          // Última etapa - finalizar
          currentProgress = 100;
          clearInterval(interval);
          
          // Simular resultados baseados no tipo de exame
          const results = generateResultsByExamType(examType);
          onAnalysisComplete(results);
        }
      }

      setProgress(Math.min(currentProgress, 100));
    }, 150); // Intervalo mais lento para melhor visualização

    return interval;
  };

  const generateResultsByExamType = (type: string): any => {
    const typeLower = type.toLowerCase();
    
    if (typeLower.includes('tomografia') || typeLower.includes('tc')) {
      return {
        summary: 'Análise de TC revela estruturas anatômicas bem definidas com possível nódulo pulmonar no lobo superior direito.',
        findings: [
          'Nódulo pulmonar de 1.8cm no lobo superior direito',
          'Estruturas vasculares normais',
          'Parede torácica sem alterações',
          'Mediastino em posição normal'
        ],
        flags: ['nódulo_pulmonar', 'requer_atenção'],
        confidence: 0.87,
        modality: 'Tomografia Computadorizada',
        recommendations: [
          'Comparação com exames anteriores',
          'Acompanhamento em 3 meses',
          'Considerar biópsia se crescimento'
        ]
      };
    }
    
    if (typeLower.includes('ressonancia') || typeLower.includes('rm')) {
      return {
        summary: 'RM demonstra alterações degenerativas na coluna lombar com hérnia discal L4-L5.',
        findings: [
          'Hérnia discal posterolateral L4-L5',
          'Compressão da raiz L5 direita',
          'Estenose do canal medular moderada',
          'Alterações degenerativas L3-L4'
        ],
        flags: ['hernia_discal', 'compressao_radicular'],
        confidence: 0.92,
        modality: 'Ressonância Magnética',
        recommendations: [
          'Avaliação ortopédica',
          'Fisioterapia especializada',
          'Considerar tratamento cirúrgico'
        ]
      };
    }
    
    if (typeLower.includes('radiografia') || typeLower.includes('rx')) {
      return {
        summary: 'Radiografia de tórax com campos pulmonares limpos e silhueta cardíaca normal.',
        findings: [
          'Campos pulmonares sem alterações',
          'Silhueta cardíaca em limites normais',
          'Estruturas ósseas normais',
          'Diafragma bem posicionado',
          'Costelas sem fraturas'
        ],
        flags: ['normal'],
        confidence: 0.94,
        modality: 'Radiografia',
        recommendations: [
          'Exame normal',
          'Acompanhamento clínico',
          'Repetir em caso de sintomas'
        ]
      };
    }
    
    // Resultado padrão para outros tipos
    return {
      summary: 'Análise de IA concluída com achados que requerem revisão médica.',
      findings: [
        'Estruturas anatômicas identificadas',
        'Padrões de imagem analisados',
        'Possíveis alterações detectadas'
      ],
      flags: ['requer_revisao_medica'],
      confidence: 0.78,
      modality: 'Análise de IA',
      recommendations: [
        'Revisão médica obrigatória',
        'Correlação clínica necessária',
        'Considerar exames complementares'
      ]
    };
  };

  useEffect(() => {
    if (isAnalyzing) {
      setProgress(0);
      setCurrentStep(analysisSteps[0]);
      const interval = simulateAnalysis();
      
      return () => clearInterval(interval);
    }
  }, [isAnalyzing]);



  if (!isAnalyzing) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
        <div className="space-y-6">
          <div className="text-center">
            <div className="text-6xl text-gray-300 mb-4">🔬</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Análise de IA
            </h3>
            <p className="text-gray-500 mb-6">
              Clique em "Analisar IA" para iniciar a análise inteligente do exame
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="text-4xl mb-4">🤖</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Análise de IA em Andamento
          </h3>
          <p className="text-gray-600">
            {currentStep}
          </p>
        </div>

        {/* Barra de Progresso Melhorada */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="text-lg font-semibold text-gray-900">Progresso da Análise</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-2xl font-bold text-blue-600">{Math.round(progress)}%</span>
            </div>
          </div>
          
          {/* Barra de Progresso Principal */}
          <div className="relative">
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
              <div 
                className="h-4 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 rounded-full transition-all duration-700 ease-out relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                {/* Efeito de brilho */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse"></div>
              </div>
            </div>
            
            {/* Marcadores de etapas */}
            <div className="flex justify-between mt-2">
              {analysisSteps.map((_, index) => {
                const stepProgress = (index + 1) * (100 / analysisSteps.length);
                const isCompleted = progress >= stepProgress;
                return (
                  <div key={index} className="flex flex-col items-center">
                    <div className={`w-2 h-2 rounded-full ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
                    <span className="text-xs text-gray-500 mt-1">{index + 1}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Passos da Análise Melhorados */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Etapas da Análise
          </h3>
          
          {analysisSteps.map((step, index) => {
            const stepProgress = (index + 1) * (100 / analysisSteps.length);
            const isCompleted = progress >= stepProgress;
            const isCurrent = progress >= index * (100 / analysisSteps.length) && progress < stepProgress;
            
            return (
              <div 
                key={index} 
                className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-500 ease-out transform ${
                  isCompleted 
                    ? 'bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 shadow-sm' 
                    : isCurrent 
                    ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 shadow-md scale-105' 
                    : 'bg-gray-50 border border-gray-200'
                }`}
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg' 
                    : isCurrent 
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg animate-pulse' 
                    : 'bg-gray-300 text-gray-600'
                }`}>
                  {isCompleted ? '✓' : index + 1}
                </div>
                
                <div className="flex-1">
                  <span className={`text-base font-medium transition-all duration-300 ${
                    isCompleted 
                      ? 'text-green-800' 
                      : isCurrent 
                      ? 'text-blue-800' 
                      : 'text-gray-600'
                  }`}>
                    {step}
                  </span>
                  
                  {isCurrent && (
                    <div className="mt-1 flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-blue-600 font-medium">Processando...</span>
                    </div>
                  )}
                </div>
                
                {isCompleted && (
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Informações da Análise */}
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center space-x-2 mb-2">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium text-blue-900">Análise em Tempo Real</span>
          </div>
          <p className="text-sm text-blue-800">
            A IA está analisando o exame <strong>{examType}</strong> usando algoritmos avançados de diagnóstico por imagem.
            Este processo é supervisionado e requer sempre revisão médica final.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <span className="text-sm font-medium text-yellow-900">Importante</span>
          </div>
          <p className="text-sm text-yellow-800 mt-1">
            Esta análise é uma <strong>pré-leitura da IA</strong> e não substitui a avaliação médica profissional. 
            Todos os resultados devem ser revisados e validados por um médico qualificado.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RealTimeAIAnalysis;
