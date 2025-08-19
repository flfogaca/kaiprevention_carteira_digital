import React, { useState } from 'react';
import { ExamSubmissionForm as ExamForm, ExamType } from '../../types';
import KaiButton from '../ui/KaiButton';
import ImageUploadArea from '../ai-analysis/ImageUploadArea';

interface ExamSubmissionFormProps {
  examTypes: ExamType[];
  onSubmit: (formData: ExamForm, files: File[], laudos: File[]) => void;
  className?: string;
}

const ExamSubmissionForm: React.FC<ExamSubmissionFormProps> = ({
  examTypes,
  onSubmit,
  className = ''
}) => {
  const [formData, setFormData] = useState<ExamForm>({
    examType: '',
    examDate: '',
    location: '',
    description: '',
    painLevel: 5,
    symptoms: '',
    additionalNotes: ''
  });

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [uploadedLaudos, setUploadedLaudos] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof ExamForm, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFilesSelected = (files: File[]) => {
    setUploadedFiles(files);
  };

  const handleLaudosSelected = (files: File[]) => {
    setUploadedLaudos(files);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.examType || (uploadedFiles.length === 0 && uploadedLaudos.length === 0)) {
      alert('Por favor, preencha o tipo de exame e faça upload de pelo menos um arquivo (imagem ou laudo).');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await onSubmit(formData, uploadedFiles, uploadedLaudos);
      // Reset form after successful submission
      setFormData({
        examType: '',
        examDate: '',
        location: '',
        description: '',
        painLevel: 5,
        symptoms: '',
        additionalNotes: ''
      });
      setUploadedFiles([]);
      setUploadedLaudos([]);
    } catch (error) {
      console.error('Erro ao submeter exame:', error);
    } finally {
      setIsSubmitting(false);
    }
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

  return (
    <div className={`bg-white rounded-2xl shadow-xl p-8 ${className}`}>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Adicionar Exame Externo
        </h2>
        <p className="text-lg text-gray-600">
          Preencha as informações do seu exame e faça upload dos arquivos
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Informações Básicas do Exame */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tipo de Exame */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Exame *
            </label>
            <select
              value={formData.examType}
              onChange={(e) => handleInputChange('examType', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-main focus:border-primary-main transition-colors"
              required
            >
              <option value="">Selecione o tipo de exame</option>
              {examTypes.map(type => (
                <optgroup key={type.category} label={type.category}>
                  <option value={type.id}>
                    {type.name}
                  </option>
                </optgroup>
              ))}
            </select>
          </div>

          {/* Data do Exame */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data do Exame *
            </label>
            <input
              type="date"
              value={formData.examDate}
              onChange={(e) => handleInputChange('examDate', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-main focus:border-primary-main transition-colors"
              required
            />
          </div>

          {/* Local */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Local onde foi realizado *
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              placeholder="Ex: Hospital São Lucas, Clínica ABC..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-main focus:border-primary-main transition-colors"
              required
            />
          </div>

          {/* Nível de Dor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nível de Dor (0-10)
            </label>
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="10"
                value={formData.painLevel}
                onChange={(e) => handleInputChange('painLevel', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>0 - Sem dor</span>
                <span className={`font-medium ${getPainLevelColor(formData.painLevel)}`}>
                  {formData.painLevel}/10 ({getPainLevelText(formData.painLevel)})
                </span>
                <span>10 - Dor máxima</span>
              </div>
            </div>
          </div>
        </div>

        {/* Descrição e Sintomas */}
        <div className="space-y-6">
          {/* Descrição do Exame */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descrição do Exame *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Descreva o exame realizado, região do corpo, etc..."
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-main focus:border-primary-main transition-colors resize-none"
              required
            />
          </div>

          {/* Sintomas */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sintomas e Queixas
            </label>
            <textarea
              value={formData.symptoms}
              onChange={(e) => handleInputChange('symptoms', e.target.value)}
              placeholder="Descreva os sintomas, queixas, dores, etc..."
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-main focus:border-primary-main transition-colors resize-none"
            />
          </div>

          {/* Observações Adicionais */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Observações Adicionais
            </label>
            <textarea
              value={formData.additionalNotes}
              onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
              placeholder="Informações adicionais que considera importantes..."
              rows={2}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-main focus:border-primary-main transition-colors resize-none"
            />
          </div>
        </div>

        {/* Upload de Arquivos */}
        <div className="space-y-6">
          {/* Upload de Imagens */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Imagens do Exame
            </label>
            <ImageUploadArea
              onImageSelected={(file) => setUploadedFiles([file])}
              onFilesSelected={handleFilesSelected}
            />
            {uploadedFiles.length > 0 && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-green-800 font-medium">
                    {uploadedFiles.length} imagem(ns) selecionada(s)
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Upload de Laudos */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Laudos Médicos (PDF)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-primary-main/50 transition-colors">
              <div className="space-y-4">
                <div className="text-4xl text-gray-400">📄</div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Upload de Laudos
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Faça upload dos laudos médicos em PDF para complementar o exame
                  </p>
                  <p className="text-sm text-gray-500 mb-6">
                    Formatos aceitos: PDF | Tamanho máximo: 10MB por arquivo
                  </p>
                </div>

                <input
                  type="file"
                  accept=".pdf"
                  multiple
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    setUploadedLaudos(files);
                  }}
                  className="hidden"
                  id="laudo-input"
                />
                
                <KaiButton
                  variant="outline"
                  size="large"
                  onClick={() => document.getElementById('laudo-input')?.click()}
                  className="min-w-[200px]"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  Selecionar Laudos
                </KaiButton>
              </div>
            </div>
            
            {uploadedLaudos.length > 0 && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-2 mb-3">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-blue-800 font-medium">
                    {uploadedLaudos.length} laudo(s) selecionado(s)
                  </span>
                </div>
                <div className="space-y-2">
                  {uploadedLaudos.map((file, index) => (
                    <div key={index} className="flex items-center justify-between text-sm text-blue-700">
                      <span>{file.name}</span>
                      <span>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Resumo dos Uploads */}
        {(uploadedFiles.length > 0 || uploadedLaudos.length > 0) && (
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Resumo dos Arquivos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Imagens:</p>
                <p className="text-gray-900">{uploadedFiles.length} arquivo(s)</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Laudos:</p>
                <p className="text-gray-900">{uploadedLaudos.length} arquivo(s)</p>
              </div>
            </div>
          </div>
        )}

        {/* Botões de Ação */}
        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
          <KaiButton
            type="button"
            variant="outline"
            size="large"
            onClick={() => {
              setFormData({
                examType: '',
                examDate: '',
                location: '',
                description: '',
                painLevel: 5,
                symptoms: '',
                additionalNotes: ''
              });
              setUploadedFiles([]);
              setUploadedLaudos([]);
            }}
            className="flex-1"
            disabled={isSubmitting}
          >
            Limpar Formulário
          </KaiButton>
          
          <KaiButton
            type="submit"
            variant="primary"
            size="large"
            className="flex-1"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Enviando...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                <span>Enviar Exame</span>
              </div>
            )}
          </KaiButton>
        </div>
      </form>
    </div>
  );
};

export default ExamSubmissionForm;
