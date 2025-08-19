export interface ExternalExamSubmission {
  id: string;
  clientId: string;
  clientName: string;
  examType: string;
  examDate: string;
  location: string;
  status: 'enviado' | 'em_analise_ia' | 'em_revisao_medica' | 'aprovado' | 'devolvido';
  description: string;
  painLevel: number;
  symptoms: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExternalExamFile {
  id: string;
  submissionId: string;
  fileName: string;
  fileType: 'dicom' | 'image' | 'pdf';
  fileSize: number;
  url: string;
  uploadedAt: string;
}

export interface AIPrelab {
  id: string;
  submissionId: string;
  summary: string;
  findings: string[];
  flags: string[];
  disclaimer: string;
  confidence: number;
  generatedAt: string;
  reviewedBy?: string;
  medicalNotes?: string;
  aiCorrections?: string[];
}

export interface MedicalReview {
  id: string;
  submissionId: string;
  reviewerId: string;
  reviewerName: string;
  decision: 'aprovado' | 'devolvido' | 'complemento_solicitado';
  comments: string;
  medicalNotes: string;
  aiAnalysisReviewed: boolean;
  aiCorrections: string[];
  reviewedAt: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
}

export interface MedicalUser {
  id: string;
  name: string;
  specialty: string;
  crm: string;
  email: string;
}

export interface ExamType {
  id: string;
  name: string;
  category: string;
  description: string;
  requiresSpecialAttention: boolean;
}

export interface UploadProgress {
  fileName: string;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
  error?: string;
}

export interface ClientDashboardStats {
  totalExams: number;
  pendingAnalysis: number;
  approved: number;
  returned: number;
  lastUpload: string;
}

export interface MedicalDashboardStats {
  pendingReviews: number;
  completedToday: number;
  totalReviewed: number;
  averageResponseTime: number;
}

export interface ExamSubmissionForm {
  examType: string;
  examDate: string;
  location: string;
  description: string;
  painLevel: number;
  symptoms: string;
  additionalNotes: string;
}
