import { 
  ExternalExamSubmission, 
  ExternalExamFile, 
  AIPrelab, 
  MedicalReview,
  Client,
  MedicalUser,
  ExamType 
} from '../types';

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'Maria Silva Santos',
    email: 'maria.silva@email.com',
    phone: '(11) 99999-9999',
    dateOfBirth: '1985-03-15'
  },
  {
    id: '2',
    name: 'João Carlos Oliveira',
    email: 'joao.oliveira@email.com',
    phone: '(11) 88888-8888',
    dateOfBirth: '1978-07-22'
  },
  {
    id: '3',
    name: 'Ana Paula Costa',
    email: 'ana.costa@email.com',
    phone: '(11) 77777-7777',
    dateOfBirth: '1990-11-08'
  }
];

export const mockMedicalUsers: MedicalUser[] = [
  {
    id: '1',
    name: 'Dr. Carlos Eduardo Mendes',
    specialty: 'Radiologia',
    crm: '12345-SP',
    email: 'dr.carlos@kai.com.br'
  },
  {
    id: '2',
    name: 'Dra. Ana Paula Costa',
    specialty: 'Cardiologia',
    crm: '67890-SP',
    email: 'dra.ana@kai.com.br'
  }
];

export const mockExamTypes: ExamType[] = [
  {
    id: '1',
    name: 'Tomografia Computadorizada',
    category: 'Imagem',
    description: 'Exame de imagem para diagnóstico por imagem',
    requiresSpecialAttention: false
  },
  {
    id: '2',
    name: 'Ressonância Magnética',
    category: 'Imagem',
    description: 'Exame de imagem para diagnóstico por imagem',
    requiresSpecialAttention: false
  },
  {
    id: '3',
    name: 'Radiografia',
    category: 'Imagem',
    description: 'Exame de imagem para diagnóstico por imagem',
    requiresSpecialAttention: false
  },
  {
    id: '4',
    name: 'Ecocardiograma',
    category: 'Cardiologia',
    description: 'Exame para análise do coração',
    requiresSpecialAttention: true
  },
  {
    id: '5',
    name: 'Ultrassom Abdominal',
    category: 'Imagem',
    description: 'Exame de ultrassom do abdome',
    requiresSpecialAttention: false
  },
  {
    id: '6',
    name: 'Mamografia',
    category: 'Imagem',
    description: 'Exame de imagem das mamas',
    requiresSpecialAttention: true
  }
];

export const mockExternalExamSubmissions: ExternalExamSubmission[] = [
  {
    id: '1',
    clientId: '1',
    clientName: 'Maria Silva Santos',
    examType: 'Tomografia Computadorizada',
    examDate: '2024-01-15',
    location: 'Hospital São Lucas',
    status: 'em_revisao_medica',
    description: 'TC de tórax para avaliação pulmonar',
    painLevel: 8,
    symptoms: 'Dor no peito há 3 dias, com irradiação para o braço esquerdo',
    createdAt: '2024-01-16T10:00:00Z',
    updatedAt: '2024-01-16T14:30:00Z'
  },
  {
    id: '2',
    clientId: '2',
    clientName: 'João Carlos Oliveira',
    examType: 'Ressonância Magnética',
    examDate: '2024-01-10',
    location: 'Clínica Diagnóstica',
    status: 'aprovado',
    description: 'RM da coluna lombar',
    painLevel: 6,
    symptoms: 'Dor lombar persistente há 2 semanas',
    createdAt: '2024-01-11T09:00:00Z',
    updatedAt: '2024-01-15T16:00:00Z'
  },
  {
    id: '3',
    clientId: '1',
    clientName: 'Maria Silva Santos',
    examType: 'Radiografia',
    examDate: '2024-01-20',
    location: 'Centro Médico ABC',
    status: 'em_analise_ia',
    description: 'RX de tórax para controle',
    painLevel: 3,
    symptoms: 'Tosse seca há alguns dias',
    createdAt: '2024-01-21T08:00:00Z',
    updatedAt: '2024-01-21T08:00:00Z'
  },
  {
    id: '4',
    clientId: '3',
    clientName: 'Ana Paula Costa',
    examType: 'Radiografia',
    examDate: '2024-01-18',
    location: 'Hospital Beneficência Portuguesa',
    status: 'em_analise_ia',
    description: 'RX de tórax PA e perfil',
    painLevel: 5,
    symptoms: 'Dispneia e dor torácica',
    createdAt: '2024-01-19T09:00:00Z',
    updatedAt: '2024-01-19T09:00:00Z'
  }
];

export const mockExternalExamFiles: ExternalExamFile[] = [
  {
    id: '1',
    submissionId: '1',
    fileName: 'TC_TORAX_MARIA_SILVA.dcm',
    fileType: 'dicom',
    fileSize: 256000000,
    url: '/exams/tomografia computadorizada.jpeg',
    uploadedAt: '2024-01-16T10:05:00Z'
  },
  {
    id: '2',
    submissionId: '1',
    fileName: 'LAUDO_TC_TORAX_MARIA.pdf',
    fileType: 'pdf',
    fileSize: 512000,
    url: '/exams/laudo_tc_torax.pdf',
    uploadedAt: '2024-01-16T10:10:00Z'
  },
  {
    id: '3',
    submissionId: '2',
    fileName: 'RM_COLUNAL_JOAO.dcm',
    fileType: 'dicom',
    fileSize: 512000000,
    url: '/exams/ressonacia magnetica.jpeg',
    uploadedAt: '2024-01-11T09:05:00Z'
  },
  {
    id: '4',
    submissionId: '2',
    fileName: 'LAUDO_RM_COLUNAL_JOAO.pdf',
    fileType: 'pdf',
    fileSize: 768000,
    url: '/exams/laudo_rm_coluna.pdf',
    uploadedAt: '2024-01-11T09:15:00Z'
  },
  {
    id: '5',
    submissionId: '3',
    fileName: 'RX_TORAX_MARIA.jpg',
    fileType: 'image',
    fileSize: 2048000,
    url: '/exams/radiografia.jpeg',
    uploadedAt: '2024-01-21T08:05:00Z'
  },
  {
    id: '6',
    submissionId: '4',
    fileName: 'RX_TORAX_ANA.jpg',
    fileType: 'image',
    fileSize: 1536000,
    url: '/exams/Radiografia 2.jpeg',
    uploadedAt: '2024-01-19T09:05:00Z'
  },
  {
    id: '7',
    submissionId: '4',
    fileName: 'LAUDO_RX_TORAX_ANA.pdf',
    fileType: 'pdf',
    fileSize: 384000,
    url: '/exams/laudo_rx_torax.pdf',
    uploadedAt: '2024-01-19T09:10:00Z'
  }
];

export const mockAIPrelabs: AIPrelab[] = [
  {
    id: '1',
    submissionId: '1',
    summary: 'Lesão suspeita em pulmão direito. Recomenda-se revisão médica urgente.',
    findings: [
      'Nódulo pulmonar de 2.5cm no lobo superior direito',
      'Artefato de baixa qualidade na região apical',
      'Parede torácica sem alterações significativas'
    ],
    flags: ['achado_suspeito', 'urgente'],
    disclaimer: 'Pré-leitura IA. Não substitui avaliação médica.',
    confidence: 0.87,
    generatedAt: '2024-01-16T11:00:00Z'
  },
  {
    id: '2',
    submissionId: '2',
    summary: 'Hérnia discal L4-L5 com compressão radicular moderada.',
    findings: [
      'Hérnia discal posterolateral L4-L5',
      'Compressão da raiz L5 direita',
      'Estenose do canal medular moderada'
    ],
    flags: ['hernia_discal', 'compressao_radicular'],
    disclaimer: 'Pré-leitura IA. Não substitui avaliação médica.',
    confidence: 0.92,
    generatedAt: '2024-01-11T10:00:00Z'
  },
  {
    id: '3',
    submissionId: '3',
    summary: 'Radiografia de tórax normal sem alterações significativas.',
    findings: [
      'Estruturas ósseas normais',
      'Campos pulmonares sem alterações',
      'Silhueta cardíaca em limites normais',
      'Diafragma bem posicionado'
    ],
    flags: ['normal'],
    disclaimer: 'Pré-leitura IA. Não substitui avaliação médica.',
    confidence: 0.94,
    generatedAt: '2024-01-21T09:00:00Z'
  },
  {
    id: '4',
    submissionId: '4',
    summary: 'Radiografia de tórax com alterações sugestivas de processo infeccioso.',
    findings: [
      'Opacidades alveolares bilaterais',
      'Aumento da densidade pulmonar',
      'Silhueta cardíaca preservada',
      'Diafragma em posição normal'
    ],
    flags: ['alteracao_infecciosa', 'opacidades_alveolares'],
    disclaimer: 'Pré-leitura IA. Não substitui avaliação médica.',
    confidence: 0.89,
    generatedAt: '2024-01-19T10:00:00Z'
  }
];

export const mockMedicalReviews: MedicalReview[] = [
  {
    id: '1',
    submissionId: '2',
    reviewerId: '1',
    reviewerName: 'Dr. Carlos Eduardo Mendes',
    decision: 'aprovado',
    comments: 'Exame bem realizado. Hérnia discal confirmada.',
    medicalNotes: 'Paciente deve ser encaminhado para fisioterapia e acompanhamento ortopédico.',
    aiAnalysisReviewed: true,
    aiCorrections: ['Confirmação da compressão radicular'],
    reviewedAt: '2024-01-15T16:00:00Z'
  }
];
