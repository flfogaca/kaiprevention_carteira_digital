import React from 'react';
import KaiButton from '../ui/KaiButton';

interface LaudoViewerProps {
  isOpen: boolean;
  onClose: () => void;
  laudoFileName: string;
  examType: string;
  clientName: string;
  examDate: string;
}

const LaudoViewer: React.FC<LaudoViewerProps> = ({
  isOpen,
  onClose,
  laudoFileName,
  examType,
  clientName,
  examDate
}) => {
  if (!isOpen) return null;

  // Laudo mocado baseado no tipo de exame
  const generateMockLaudo = () => {
    const examTypeLower = examType.toLowerCase();
    
    if (examTypeLower.includes('tomografia') || examTypeLower.includes('tc')) {
      return {
        title: 'LAUDO DE TOMOGRAFIA COMPUTADORIZADA DE TÓRAX',
        indication: 'Avaliação de dor torácica e dispneia',
        technique: 'Exame realizado em equipamento multislice de 64 canais, com cortes axiais de 1,25mm de espessura, desde os ápices pulmonares até o recesso costo-frênico posterior. Administrado contraste iodado endovenoso.',
        findings: [
          'Pulmões com parênquima de aspecto habitual, sem consolidações ou nódulos evidentes.',
          'Árvore traqueobrônquica pérvea, sem sinais de estenose.',
          'Coração com dimensões normais. Aorta e ramos principais sem alterações significativas.',
          'Estruturas mediastinais centradas, sem linfonodomegalias.',
          'Parede torácica e partes moles sem particularidades.',
          'Pequeno derrame pleural à direita.'
        ],
        conclusion: 'Pequeno derrame pleural à direita. Demais estruturas torácicas dentro dos limites da normalidade.',
        recommendations: [
          'Correlação clínica',
          'Controle evolutivo em 30 dias se sintomatologia persistir'
        ]
      };
    }
    
    if (examTypeLower.includes('ressonância') || examTypeLower.includes('rm')) {
      return {
        title: 'LAUDO DE RESSONÂNCIA MAGNÉTICA DE COLUNA LOMBAR',
        indication: 'Investigação de lombociatalgia',
        technique: 'Exame realizado em equipamento de 1,5T, com sequências ponderadas em T1, T2 e STIR nos planos sagital e axial.',
        findings: [
          'Alinhamento vertebral preservado.',
          'Sinais degenerativos discais em L4-L5 e L5-S1.',
          'Protrusão discal posterior em L4-L5 com compressão da raiz L5 à direita.',
          'Estenose do canal vertebral moderada em L4-L5.',
          'Facetas articulares com sinais degenerativos.',
          'Musculatura paravertebral sem alterações significativas.'
        ],
        conclusion: 'Discopatia degenerativa L4-L5 e L5-S1 com protrusão discal posterior em L4-L5 causando compressão da raiz L5 direita e estenose moderada do canal vertebral.',
        recommendations: [
          'Correlação clínica',
          'Avaliação ortopédica/neurocirúrgica',
          'Fisioterapia especializada'
        ]
      };
    }
    
    // Laudo genérico para outros tipos
    return {
      title: `LAUDO DE ${examType.toUpperCase()}`,
      indication: 'Avaliação clínica conforme solicitação médica',
      technique: 'Exame realizado conforme protocolo institucional padronizado.',
      findings: [
        'Estruturas anatômicas com morfologia preservada.',
        'Ausência de alterações significativas no segmento avaliado.',
        'Parâmetros dentro dos limites da normalidade.'
      ],
      conclusion: 'Exame dentro dos limites da normalidade.',
      recommendations: [
        'Correlação clínica',
        'Seguimento conforme orientação do médico assistente'
      ]
    };
  };

  const laudo = generateMockLaudo();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Visualizar Laudo</h2>
              <p className="text-gray-600 mt-1">{laudoFileName}</p>
            </div>
            <div className="flex items-center space-x-3">
              <KaiButton variant="outline" size="small">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Baixar PDF
              </KaiButton>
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
        </div>

        {/* Content */}
        <div className="p-8 space-y-8 bg-white">
          {/* Header do Laudo */}
          <div className="text-center border-b border-gray-200 pb-6">
            <div className="mb-4">
              <img src="/logo-hospital.png" alt="Hospital" className="h-16 mx-auto mb-4" onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }} />
              <h1 className="text-2xl font-bold text-gray-900 mb-2">HOSPITAL SÃO LUCAS</h1>
              <p className="text-gray-600">Departamento de Radiologia e Diagnóstico por Imagem</p>
              <p className="text-sm text-gray-500 mt-2">
                Rua das Flores, 123 - Centro - São Paulo/SP - CEP: 01234-567<br/>
                Tel: (11) 1234-5678 | CNPJ: 12.345.678/0001-90
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">{laudo.title}</h2>
            </div>
          </div>

          {/* Dados do Paciente */}
          <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">DADOS DO PACIENTE</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p><span className="font-semibold">Nome:</span> {clientName}</p>
                <p><span className="font-semibold">Data do Exame:</span> {new Date(examDate).toLocaleDateString('pt-BR')}</p>
              </div>
              <div>
                <p><span className="font-semibold">Tipo de Exame:</span> {examType}</p>
                <p><span className="font-semibold">Data do Laudo:</span> {new Date().toLocaleDateString('pt-BR')}</p>
              </div>
            </div>
          </div>

          {/* Indicação Clínica */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">INDICAÇÃO CLÍNICA</h3>
            <p className="text-gray-700 leading-relaxed">{laudo.indication}</p>
          </div>

          {/* Técnica */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">TÉCNICA</h3>
            <p className="text-gray-700 leading-relaxed">{laudo.technique}</p>
          </div>

          {/* Achados */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">ACHADOS</h3>
            <div className="space-y-2">
              {laudo.findings.map((finding, index) => (
                <p key={index} className="text-gray-700 leading-relaxed">
                  • {finding}
                </p>
              ))}
            </div>
          </div>

          {/* Conclusão */}
          <div className="bg-green-50 rounded-lg p-6 border border-green-200">
            <h3 className="text-lg font-semibold text-green-900 mb-3">CONCLUSÃO</h3>
            <p className="text-green-800 leading-relaxed font-medium">{laudo.conclusion}</p>
          </div>

          {/* Recomendações */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">RECOMENDAÇÕES</h3>
            <div className="space-y-2">
              {laudo.recommendations.map((rec, index) => (
                <p key={index} className="text-gray-700 leading-relaxed">
                  • {rec}
                </p>
              ))}
            </div>
          </div>

          {/* Assinatura */}
          <div className="border-t border-gray-200 pt-6">
            <div className="text-center">
              <div className="inline-block">
                <div className="border-t-2 border-gray-400 pt-2 mt-8 w-64">
                  <p className="font-semibold text-gray-900">Dr. Carlos Eduardo Mendes</p>
                  <p className="text-sm text-gray-600">CRM-SP 12345</p>
                  <p className="text-sm text-gray-600">Especialista em Radiologia e Diagnóstico por Imagem</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 text-center text-xs text-gray-500">
              <p>Este laudo foi gerado eletronicamente e possui validade legal.</p>
              <p>Data e hora da emissão: {new Date().toLocaleString('pt-BR')}</p>
            </div>
          </div>
        </div>

        {/* Footer com Ações */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 rounded-b-2xl">
          <div className="flex flex-col md:flex-row gap-3 md:justify-end">
            <KaiButton
              variant="outline"
              size="medium"
              className="flex items-center justify-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H9.5a2 2 0 01-2-2V7a2 2 0 012-2h7A2 2 0 0118 7v2" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12h.01" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12h.01" />
              </svg>
              Imprimir
            </KaiButton>

            <KaiButton
              variant="secondary"
              size="medium"
              className="flex items-center justify-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              Compartilhar
            </KaiButton>

            <KaiButton
              variant="primary"
              size="medium"
              onClick={onClose}
              className="flex items-center justify-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Fechar
            </KaiButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LaudoViewer;
