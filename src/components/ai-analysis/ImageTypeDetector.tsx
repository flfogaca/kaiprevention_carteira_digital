import React from 'react';

export interface DetectedImageType {
  type: 'radiografia' | 'tomografia' | 'ressonancia' | 'ecocardiograma' | 'ultrassom' | 'outro';
  modality: string;
  bodyPart: string;
  confidence: number;
  description: string;
  icon: string;
  color: string;
}

interface ImageTypeDetectorProps {
  fileName: string;
  fileType: string;
  onTypeDetected: (detectedType: DetectedImageType) => void;
}

const ImageTypeDetector: React.FC<ImageTypeDetectorProps> = ({
  fileName,
  fileType,
  onTypeDetected
}) => {
  const detectImageType = (): DetectedImageType => {
    const fileNameLower = fileName.toLowerCase();
    
    // Padrões para radiografias
    if (fileNameLower.includes('rx') || fileNameLower.includes('raiox') || fileNameLower.includes('radiografia')) {
      if (fileNameLower.includes('torax') || fileNameLower.includes('torax') || fileNameLower.includes('peito')) {
        return {
          type: 'radiografia',
          modality: 'Radiografia',
          bodyPart: 'Tórax',
          confidence: 0.95,
          description: 'Radiografia de tórax para avaliação pulmonar e cardíaca',
          icon: '🫁',
          color: 'bg-blue-100 text-blue-800 border-blue-200'
        };
      }
      if (fileNameLower.includes('coluna') || fileNameLower.includes('spine') || fileNameLower.includes('vertebra')) {
        return {
          type: 'radiografia',
          modality: 'Radiografia',
          bodyPart: 'Coluna',
          confidence: 0.95,
          description: 'Radiografia da coluna vertebral',
          icon: '🦴',
          color: 'bg-blue-100 text-blue-800 border-blue-200'
        };
      }
      if (fileNameLower.includes('abdome') || fileNameLower.includes('abdominal')) {
        return {
          type: 'radiografia',
          modality: 'Radiografia',
          bodyPart: 'Abdome',
          confidence: 0.95,
          description: 'Radiografia abdominal',
          icon: '🫃',
          color: 'bg-blue-100 text-blue-800 border-blue-200'
        };
      }
      return {
        type: 'radiografia',
        modality: 'Radiografia',
        bodyPart: 'Não especificado',
        confidence: 0.90,
        description: 'Radiografia médica',
        icon: '📷',
        color: 'bg-blue-100 text-blue-800 border-blue-200'
      };
    }

    // Padrões para tomografias
    if (fileNameLower.includes('tc') || fileNameLower.includes('ct') || fileNameLower.includes('tomografia')) {
      if (fileNameLower.includes('torax') || fileNameLower.includes('peito')) {
        return {
          type: 'tomografia',
          modality: 'Tomografia Computadorizada',
          bodyPart: 'Tórax',
          confidence: 0.95,
          description: 'TC de tórax para análise detalhada pulmonar',
          icon: '🫁',
          color: 'bg-green-100 text-green-800 border-green-200'
        };
      }
      if (fileNameLower.includes('cranio') || fileNameLower.includes('cerebro') || fileNameLower.includes('head')) {
        return {
          type: 'tomografia',
          modality: 'Tomografia Computadorizada',
          bodyPart: 'Cranio',
          confidence: 0.95,
          description: 'TC de crânio para análise cerebral',
          icon: '🧠',
          color: 'bg-green-100 text-green-800 border-green-200'
        };
      }
      return {
        type: 'tomografia',
        modality: 'Tomografia Computadorizada',
        bodyPart: 'Não especificado',
        confidence: 0.90,
        description: 'Tomografia computadorizada',
        icon: '🔬',
        color: 'bg-green-100 text-green-800 border-green-200'
      };
    }

    // Padrões para ressonâncias
    if (fileNameLower.includes('rm') || fileNameLower.includes('mri') || fileNameLower.includes('ressonancia')) {
      if (fileNameLower.includes('coluna') || fileNameLower.includes('spine')) {
        return {
          type: 'ressonancia',
          modality: 'Ressonância Magnética',
          bodyPart: 'Coluna',
          confidence: 0.95,
          description: 'RM da coluna vertebral',
          icon: '🦴',
          color: 'bg-purple-100 text-purple-800 border-purple-200'
        };
      }
      if (fileNameLower.includes('cranio') || fileNameLower.includes('cerebro')) {
        return {
          type: 'ressonancia',
          modality: 'Ressonância Magnética',
          bodyPart: 'Cranio',
          confidence: 0.95,
          description: 'RM de crânio para análise cerebral',
          icon: '🧠',
          color: 'bg-purple-100 text-purple-800 border-purple-200'
        };
      }
      return {
        type: 'ressonancia',
        modality: 'Ressonância Magnética',
        bodyPart: 'Não especificado',
        confidence: 0.90,
        description: 'Ressonância magnética',
        icon: '🧲',
        color: 'bg-purple-100 text-purple-800 border-purple-200'
      };
    }

    // Padrões para ecocardiogramas
    if (fileNameLower.includes('eco') || fileNameLower.includes('ecocardio') || fileNameLower.includes('echocardio')) {
      return {
        type: 'ecocardiograma',
        modality: 'Ecocardiograma',
        bodyPart: 'Coração',
        confidence: 0.95,
        description: 'Ecocardiograma para análise cardíaca',
        icon: '❤️',
        color: 'bg-red-100 text-red-800 border-red-200'
      };
    }

    // Padrões para ultrassons
    if (fileNameLower.includes('us') || fileNameLower.includes('ultrassom') || fileNameLower.includes('ultrasound')) {
      if (fileNameLower.includes('abdome') || fileNameLower.includes('abdominal')) {
        return {
          type: 'ultrassom',
          modality: 'Ultrassom',
          bodyPart: 'Abdome',
          confidence: 0.90,
          description: 'Ultrassom abdominal',
          icon: '🫃',
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200'
        };
      }
      return {
        type: 'ultrassom',
        modality: 'Ultrassom',
        bodyPart: 'Não especificado',
        confidence: 0.85,
        description: 'Exame de ultrassom',
        icon: '🌊',
        color: 'bg-yellow-100 text-yellow-800 border-yellow-200'
      };
    }

    // Análise por extensão de arquivo
    if (fileType.includes('dicom') || fileNameLower.includes('.dcm')) {
      return {
        type: 'outro',
        modality: 'DICOM',
        bodyPart: 'Não especificado',
        confidence: 0.80,
        description: 'Arquivo DICOM médico',
        icon: '💾',
        color: 'bg-gray-100 text-gray-800 border-gray-200'
      };
    }

    // Padrões genéricos por palavras-chave
    if (fileNameLower.includes('torax') || fileNameLower.includes('peito')) {
      return {
        type: 'radiografia',
        modality: 'Radiografia',
        bodyPart: 'Tórax',
        confidence: 0.85,
        description: 'Imagem do tórax (provavelmente radiografia)',
        icon: '🫁',
        color: 'bg-blue-100 text-blue-800 border-blue-200'
      };
    }

    if (fileNameLower.includes('coluna') || fileNameLower.includes('spine')) {
      return {
        type: 'radiografia',
        modality: 'Radiografia',
        bodyPart: 'Coluna',
        confidence: 0.85,
        description: 'Imagem da coluna vertebral',
        icon: '🦴',
        color: 'bg-blue-100 text-blue-800 border-blue-200'
      };
    }

    // Padrão genérico para imagens médicas
    return {
      type: 'outro',
      modality: 'Imagem Médica',
      bodyPart: 'Não especificado',
      confidence: 0.70,
      description: 'Imagem médica não categorizada',
      icon: '📷',
      color: 'bg-gray-100 text-gray-800 border-gray-200'
    };
  };

  React.useEffect(() => {
    const detectedType = detectImageType();
    onTypeDetected(detectedType);
  }, [fileName, fileType, onTypeDetected]);

  return null; // Componente não renderiza nada, apenas detecta o tipo
};

export default ImageTypeDetector;
