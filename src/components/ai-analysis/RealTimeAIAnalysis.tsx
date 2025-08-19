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
    'Inicializando análise de IA...',
    'Carregando modelo de diagnóstico...',
    'Processando imagem médica...',
    'Analisando estruturas anatômicas...',
    'Identificando padrões radiológicos...',
    'Gerando relatório preliminar...',
    'Finalizando análise...'
  ]);

  const simulateAnalysis = () => {
    let currentProgress = 0;
    let stepIndex = 0;

    const interval = setInterval(() => {
      currentProgress += Math.random() * 15 + 5; // Progresso variável
      
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Simular resultados baseados no tipo de exame
        const results = generateResultsByExamType(examType);
        onAnalysisComplete(results);
      }

      setProgress(currentProgress);
      
      // Atualizar passo atual
      if (currentProgress > (stepIndex + 1) * (100 / analysisSteps.length)) {
        stepIndex = Math.min(stepIndex + 1, analysisSteps.length - 1);
        setCurrentStep(analysisSteps[stepIndex]);
      }
    }, 200);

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

        {/* Barra de Progresso */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Progresso da Análise</span>
            <span>{Math.round(progress)}%</span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div 
              className="h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Passos da Análise */}
        <div className="space-y-2">
          {analysisSteps.map((step, index) => {
            const stepProgress = (index + 1) * (100 / analysisSteps.length);
            const isCompleted = progress >= stepProgress;
            const isCurrent = progress >= index * (100 / analysisSteps.length) && progress < stepProgress;
            
            return (
              <div 
                key={index} 
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-green-50 border border-green-200' 
                    : isCurrent 
                    ? 'bg-blue-50 border border-blue-200' 
                    : 'bg-gray-50 border border-gray-200'
                }`}
              >
                <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium ${
                  isCompleted 
                    ? 'bg-green-500 text-white' 
                    : isCurrent 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-300 text-gray-600'
                }`}>
                  {isCompleted ? '✓' : index + 1}
                </div>
                
                <span className={`text-sm ${
                  isCompleted 
                    ? 'text-green-800 font-medium' 
                    : isCurrent 
                    ? 'text-blue-800 font-medium' 
                    : 'text-gray-600'
                }`}>
                  {step}
                </span>
                
                {isCurrent && (
                  <div className="ml-auto">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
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
