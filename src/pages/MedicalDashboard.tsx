import React, { useState } from 'react';
import { mockExternalExamSubmissions, mockExternalExamFiles } from '../mocks/data';
import { MedicalDashboardStats } from '../types';
import ExamCard from '../components/exam/ExamCard';
import MedicalImageViewer from '../components/ai-analysis/MedicalImageViewer';
import RealTimeAIAnalysis from '../components/ai-analysis/RealTimeAIAnalysis';
import MedicalExamDetailsModal from '../components/medical/MedicalExamDetailsModal';
import KaiButton from '../components/ui/KaiButton';

const MedicalDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'pending-reviews' | 'ai-analysis'>('dashboard');
  const [selectedExam, setSelectedExam] = useState<any>(null);
  const [showViewer, setShowViewer] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [showQuickActions, setShowQuickActions] = useState(false);

  // Simular estatísticas médicas
  const medicalStats: MedicalDashboardStats = {
    pendingReviews: mockExternalExamSubmissions.filter(e => e.status === 'em_revisao_medica').length,
    completedToday: 3,
    totalReviewed: 15,
    averageResponseTime: 2.5 // horas
  };

  const pendingExams = mockExternalExamSubmissions.filter(exam => 
    exam.status === 'em_revisao_medica' || exam.status === 'em_analise_ia'
  );

  const filteredExams = pendingExams.filter(exam => {
    const matchesSearch = exam.examType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.clientName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'todos' || exam.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getExamFile = (examId: string) => {
    return mockExternalExamFiles.find(file => file.submissionId === examId);
  };

  const getExamFiles = (examId: string) => {
    return mockExternalExamFiles.filter(file => file.submissionId === examId);
  };

  const handleViewExam = (exam: any) => {
    setSelectedExam(exam);
    setShowDetailsModal(true);
  };

  const handleCloseDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedExam(null);
  };

  const handleViewImage = () => {
    setShowDetailsModal(false);
    setShowViewer(true);
  };

  const handleCloseViewer = () => {
    setShowViewer(false);
    if (!isAnalyzing) {
      setSelectedExam(null);
    }
  };

  const handleStartAIAnalysis = (exam?: any) => {
    if (exam) {
      setSelectedExam(exam);
    }
    setShowDetailsModal(false);
    setActiveTab('ai-analysis');
    setIsAnalyzing(true);
    setAnalysisResults(null);
  };

  const handleAnalysisComplete = (results: any) => {
    setAnalysisResults(results);
    setIsAnalyzing(false);
  };

  const handleMedicalReview = (examId: string, decision: string, notes: string) => {
    console.log('Revisão médica:', { examId, decision, notes });
    // Aqui você implementaria a lógica de revisão médica
    alert('Revisão médica salva com sucesso!');
  };

  const handleQuickAction = (action: string) => {
    if (action === 'revisar') {
      setActiveTab('pending-reviews');
      setShowQuickActions(false);
    } else if (action === 'analisar') {
      setActiveTab('ai-analysis');
      setShowQuickActions(false);
      // Resetar estado de análise para mostrar lista de exames
      setIsAnalyzing(false);
      setAnalysisResults(null);
      setSelectedExam(null);
    }
  };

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-light to-primary-main bg-clip-text text-transparent">
                Dashboard Médico
              </h1>
              <p className="text-gray-600 mt-2 text-lg">
                Análise de exames com IA e revisão médica
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm text-gray-600">Médico Logado</p>
                <p className="font-medium text-gray-900">Dr. Carlos Eduardo Mendes</p>
                <p className="text-xs text-gray-500">Radiologia - CRM: 12345-SP</p>
              </div>
              
              <div className="flex space-x-2">
                <KaiButton
                  variant="outline"
                  size="small"
                  onClick={() => setActiveTab('dashboard')}
                  className={activeTab === 'dashboard' ? 'bg-primary-main text-white' : ''}
                >
                  Dashboard
                </KaiButton>
                
                <KaiButton
                  variant="outline"
                  size="small"
                  onClick={() => setActiveTab('pending-reviews')}
                  className={activeTab === 'pending-reviews' ? 'bg-primary-main text-white' : ''}
                >
                  Revisões Pendentes
                </KaiButton>
                
                <KaiButton
                  variant="outline"
                  size="small"
                  onClick={() => setActiveTab('ai-analysis')}
                  className={activeTab === 'ai-analysis' ? 'bg-primary-main text-white' : ''}
                >
                  Análise IA
                </KaiButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Estatísticas Médicas */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Revisões Pendentes', value: medicalStats.pendingReviews, color: 'bg-orange-500', icon: '🔍' },
                { label: 'Concluídos Hoje', value: medicalStats.completedToday, color: 'bg-green-500', icon: '✅' },
                { label: 'Total Revisados', value: medicalStats.totalReviewed, color: 'bg-blue-500', icon: '📊' },
                { label: 'Tempo Médio Resposta', value: `${medicalStats.averageResponseTime}h`, color: 'bg-purple-500', icon: '⏱️' }
              ].map((stat, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                  <div className="flex items-center">
                    <div className={`flex-shrink-0 w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-2xl`}>
                      {stat.icon}
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                      <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Ações Rápidas */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <KaiButton
                  variant="primary"
                  size="large"
                  onClick={() => handleQuickAction('revisar')}
                  className="h-20 flex-col justify-center"
                >
                  <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Revisar Exames
                </KaiButton>
                
                <KaiButton
                  variant="secondary"
                  size="large"
                  onClick={() => handleQuickAction('analisar')}
                  className="h-20 flex-col justify-center"
                >
                  <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Análise com IA
                </KaiButton>
                
                <KaiButton
                  variant="outline"
                  size="large"
                  className="h-20 flex-col justify-center"
                >
                  <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Relatórios
                </KaiButton>
              </div>
            </div>

            {/* Exames Disponíveis para Análise */}
            {showQuickActions && (
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Exames Disponíveis para Análise
                  </h3>
                  <KaiButton
                    variant="outline"
                    size="small"
                    onClick={() => setShowQuickActions(false)}
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Fechar
                  </KaiButton>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {pendingExams.map(exam => (
                    <div key={exam.id} className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="text-2xl">
                            {exam.examType.includes('Tomografia') ? '🔬' : 
                             exam.examType.includes('Ressonância') ? '🧲' : 
                             exam.examType.includes('Radiografia') ? '📷' : '📋'}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 text-sm">{exam.examType}</h4>
                            <p className="text-xs text-gray-600">{exam.clientName}</p>
                          </div>
                        </div>
                        
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(exam.status)} text-white`}>
                          {getStatusText(exam.status)}
                        </span>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <p className="text-xs text-gray-600">
                          <span className="font-medium">Local:</span> {exam.location}
                        </p>
                        <p className="text-xs text-gray-600">
                          <span className="font-medium">Data:</span> {new Date(exam.examDate).toLocaleDateString('pt-BR')}
                        </p>
                        <p className="text-xs text-gray-600">
                          <span className="font-medium">Sintomas:</span> {exam.symptoms}
                        </p>
                      </div>
                      
                      <div className="flex space-x-2">
                        <KaiButton
                          variant="outline"
                          size="small"
                          onClick={() => handleViewExam(exam)}
                          className="flex-1"
                        >
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          Visualizar
                        </KaiButton>
                        
                        {exam.status === 'em_analise_ia' && (
                          <KaiButton
                            variant="primary"
                            size="small"
                            onClick={() => handleStartAIAnalysis(exam)}
                            className="flex-1"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                            Analisar IA
                          </KaiButton>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Exames Recentes */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Exames Recentes</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {pendingExams.slice(0, 6).map(exam => (
                  <ExamCard
                    key={exam.id}
                    exam={exam}
                    onViewDetails={() => handleViewExam(exam)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pending-reviews' && (
          <div className="space-y-6">
            {/* Filtros e Busca */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      placeholder="Buscar por cliente ou tipo de exame..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-primary-main focus:border-primary-main"
                    />
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  {['todos', 'em_analise_ia', 'em_revisao_medica'].map(status => (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        statusFilter === status
                          ? 'bg-primary-main text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {status === 'todos' ? 'Todos' : getStatusText(status)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Lista de Exames Pendentes */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Exames Pendentes de Revisão ({filteredExams.length})
              </h3>
              
              {filteredExams.length > 0 ? (
                <div className="space-y-4">
                  {filteredExams.map(exam => {
                    const examFile = getExamFile(exam.id);
                    return (
                      <div key={exam.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h4 className="font-semibold text-gray-900">{exam.examType}</h4>
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(exam.status)} text-white`}>
                                {getStatusText(exam.status)}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">Cliente: {exam.clientName}</p>
                            <p className="text-sm text-gray-600">Local: {exam.location}</p>
                            <p className="text-sm text-gray-600">Data: {new Date(exam.examDate).toLocaleDateString('pt-BR')}</p>
                            {examFile && (
                              <p className="text-sm text-gray-600">Arquivo: {examFile.fileName}</p>
                            )}
                          </div>
                          
                          <div className="flex space-x-2">
                            <KaiButton
                              variant="outline"
                              size="small"
                              onClick={() => handleViewExam(exam)}
                            >
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                              Visualizar
                            </KaiButton>
                            
                            {exam.status === 'em_analise_ia' && (
                              <KaiButton
                                variant="primary"
                                size="small"
                                onClick={() => handleStartAIAnalysis(exam)}
                              >
                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                                Analisar IA
                              </KaiButton>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl text-gray-300 mb-4">🎉</div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Nenhum exame pendente
                  </h3>
                  <p className="text-gray-500">
                    Todos os exames foram revisados!
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'ai-analysis' && (
          <div className="space-y-6">
            {!selectedExam ? (
              // Lista de exames disponíveis para análise IA
              <div className="space-y-6">
                {/* Header */}
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                  <div className="text-center">
                    <div className="text-4xl mb-4">🤖</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Análise com IA
                    </h3>
                    <p className="text-gray-600">
                      Selecione um exame para iniciar a análise inteligente
                    </p>
                  </div>
                </div>

                {/* Lista de Exames para Análise IA */}
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Exames Disponíveis para Análise IA
                  </h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {pendingExams
                      .filter(exam => exam.status === 'em_analise_ia')
                      .map(exam => (
                        <div key={exam.id} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200 hover:shadow-lg transition-all duration-300">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <div className="text-2xl">
                                {exam.examType.includes('Tomografia') ? '🔬' : 
                                 exam.examType.includes('Ressonância') ? '🧲' : 
                                 exam.examType.includes('Radiografia') ? '📷' : '📋'}
                              </div>
                              <div>
                                <h4 className="font-semibold text-gray-900 text-sm">{exam.examType}</h4>
                                <p className="text-xs text-gray-600">{exam.clientName}</p>
                              </div>
                            </div>
                            
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-500 text-white">
                              Pronto para IA
                            </span>
                          </div>
                          
                          <div className="space-y-2 mb-4">
                            <p className="text-xs text-gray-600">
                              <span className="font-medium">Local:</span> {exam.location}
                            </p>
                            <p className="text-xs text-gray-600">
                              <span className="font-medium">Data:</span> {new Date(exam.examDate).toLocaleDateString('pt-BR')}
                            </p>
                            <p className="text-xs text-gray-600">
                              <span className="font-medium">Sintomas:</span> {exam.symptoms}
                            </p>
                          </div>
                          
                          <div className="flex space-x-2">
                            <KaiButton
                              variant="outline"
                              size="small"
                              onClick={() => handleViewExam(exam)}
                              className="flex-1"
                            >
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                              Ver Detalhes
                            </KaiButton>
                            
                            <KaiButton
                              variant="primary"
                              size="small"
                              onClick={() => handleStartAIAnalysis(exam)}
                              className="flex-1"
                            >
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                              </svg>
                              Analisar IA
                            </KaiButton>
                          </div>
                        </div>
                      ))}
                  </div>
                  
                  {pendingExams.filter(exam => exam.status === 'em_analise_ia').length === 0 && (
                    <div className="text-center py-12">
                      <div className="text-6xl text-gray-300 mb-4">🎉</div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        Nenhum exame pendente
                      </h3>
                      <p className="text-gray-500">
                        Todos os exames foram analisados pela IA!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              // Análise de um exame específico
              <div className="space-y-6">
                {/* Cabeçalho do Exame */}
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{selectedExam.examType}</h3>
                      <p className="text-gray-600">Cliente: {selectedExam.clientName}</p>
                      <p className="text-gray-600">Local: {selectedExam.location}</p>
                      <p className="text-gray-600">Data: {new Date(selectedExam.examDate).toLocaleDateString('pt-BR')}</p>
                    </div>
                    
                    <KaiButton
                      variant="outline"
                      size="small"
                      onClick={() => setSelectedExam(null)}
                    >
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      Voltar
                    </KaiButton>
                  </div>
                </div>

                               {/* Imagem do Exame - Sempre Visível */}
               {getExamFile(selectedExam.id)?.url && (
                 <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                   <div className="space-y-3">
                     <h4 className="text-lg font-medium text-gray-900 text-center">
                       {isAnalyzing ? 'Exame em Análise' : analysisResults ? 'Exame Analisado' : 'Exame Selecionado'}
                     </h4>
                     <div className="bg-gray-100 rounded-xl p-4 border border-gray-200">
                       <div className="flex items-center justify-center">
                         <img
                           src={getExamFile(selectedExam.id)?.url}
                           alt={`Imagem do exame ${selectedExam.examType}`}
                           className="max-w-full max-h-64 object-contain rounded-lg shadow-lg"
                           style={{ maxHeight: '256px' }}
                         />
                       </div>
                       <div className="mt-3 text-center">
                         <p className="text-sm text-gray-600 font-medium">
                           {getExamFile(selectedExam.id)?.fileName || selectedExam.examType}
                         </p>
                         <p className="text-xs text-gray-500 mt-1">
                           {isAnalyzing ? 'Analisando com algoritmos de IA...' : 
                            analysisResults ? 'Análise concluída pela IA' : 
                            'Pronto para análise com IA'}
                         </p>
                       </div>
                     </div>
                   </div>
                 </div>
               )}

               {/* Informações Clínicas do Exame */}
               <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                 <div className="space-y-6">
                   {/* Sintomas e Queixas */}
                   {selectedExam.symptoms && (
                     <div className="space-y-3">
                       <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                         <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33" />
                         </svg>
                         Sintomas e Queixas
                       </h4>
                       <div className="bg-red-50 rounded-xl p-4 border border-red-200">
                         <div className="flex items-start space-x-3">
                           <div className="flex-shrink-0">
                             <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                           </div>
                           <div className="flex-1">
                             <p className="text-red-800 font-medium leading-relaxed">
                               {selectedExam.symptoms}
                             </p>
                             <div className="mt-3 flex items-center space-x-4">
                               <div className="flex items-center space-x-2">
                                 <span className="text-sm font-medium text-red-700">Nível de Dor:</span>
                                 <div className="flex items-center space-x-1">
                                   {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => (
                                     <div
                                       key={level}
                                       className={`w-3 h-3 rounded-full ${
                                         level <= (selectedExam.painLevel || 0) ? 'bg-red-500' : 'bg-red-200'
                                       }`}
                                     />
                                   ))}
                                 </div>
                                 <span className="text-sm font-bold text-red-700 ml-2">
                                   {selectedExam.painLevel || 0}/10
                                 </span>
                               </div>
                             </div>
                           </div>
                         </div>
                       </div>
                     </div>
                   )}

                   {/* Observações Adicionais */}
                   {selectedExam.description && (
                     <div className="space-y-3">
                       <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                         <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33" />
                         </svg>
                         Observações Adicionais
                       </h4>
                       <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                         <div className="flex items-start space-x-3">
                           <div className="flex-shrink-0">
                             <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                           </div>
                           <div className="flex-1">
                             <p className="text-blue-800 font-medium leading-relaxed">
                               {selectedExam.description}
                             </p>
                             <div className="mt-3 text-sm text-blue-600">
                               <p><span className="font-medium">Tipo de Exame:</span> {selectedExam.examType}</p>
                               <p><span className="font-medium">Local:</span> {selectedExam.location || 'Não informado'}</p>
                               <p><span className="font-medium">Data:</span> {new Date(selectedExam.examDate).toLocaleDateString('pt-BR')}</p>
                             </div>
                           </div>
                         </div>
                       </div>
                     </div>
                   )}
                 </div>
               </div>

                {/* Análise de IA */}
                <RealTimeAIAnalysis
                  isAnalyzing={isAnalyzing}
                  onAnalysisComplete={handleAnalysisComplete}
                  examType={selectedExam.examType}
                />

                {/* Resultados e Considerações Médicas */}
                {analysisResults && (
                  <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Resultados e Considerações Médicas</h3>
                    
                    <div className="space-y-6">
                      {/* Resultados da IA */}
                      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                        <h4 className="font-medium text-blue-900 mb-2">Análise da IA:</h4>
                        <p className="text-blue-800 text-sm">{analysisResults.summary}</p>
                      </div>

                      {/* Achados da IA */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Achados Identificados:</h4>
                        <div className="space-y-2">
                          {analysisResults.findings.map((finding: string, index: number) => (
                            <div key={index} className="flex items-center space-x-2 text-sm">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-gray-700">{finding}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Flags da IA */}
                      {analysisResults.flags && analysisResults.flags.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Flags:</h4>
                          <div className="flex flex-wrap gap-2">
                            {analysisResults.flags.map((flag: string, index: number) => (
                              <span
                                key={index}
                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200"
                              >
                                {flag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Formulário de Considerações Médicas */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Considerações Médicas *
                          </label>
                          <textarea
                            rows={4}
                            placeholder="Digite suas considerações médicas, correções da IA, diagnóstico, etc..."
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-main focus:border-primary-main resize-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <KaiButton
                            variant="outline"
                            size="medium"
                            className="flex-1"
                          >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Salvar Rascunho
                          </KaiButton>
                          
                          <KaiButton
                            variant="secondary"
                            size="medium"
                            className="flex-1"
                          >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                            Solicitar Complemento
                          </KaiButton>
                          
                          <KaiButton
                            variant="primary"
                            size="medium"
                            className="flex-1"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Aprovar Exame
                          </KaiButton>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal de Detalhes do Exame */}
      {selectedExam && (
        <MedicalExamDetailsModal
          exam={selectedExam}
          examFiles={getExamFiles(selectedExam.id)}
          isOpen={showDetailsModal}
          onClose={handleCloseDetailsModal}
          onViewImage={handleViewImage}
          onStartAIAnalysis={() => handleStartAIAnalysis()}
        />
      )}

      {/* Modal do Visualizador */}
      {showViewer && selectedExam && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-6xl max-h-[90vh] overflow-hidden">
            <MedicalImageViewer
              imageUrl={getExamFile(selectedExam.id)?.url || '/exams/radiografia.jpeg'}
              fileName={selectedExam.examType}
              fileSize={getExamFile(selectedExam.id)?.fileSize || 1024000}
              onClose={handleCloseViewer}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicalDashboard;
