import React, { useState } from 'react';
import { mockExternalExamSubmissions, mockExamTypes, mockExternalExamFiles } from '../mocks/data';
import { ClientDashboardStats } from '../types';
import ExamCard from '../components/exam/ExamCard';
import ExamSubmissionForm from '../components/client/ExamSubmissionForm';
import ExamDetailsModal from '../components/client/ExamDetailsModal';
import KaiButton from '../components/ui/KaiButton';

const ClientDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'add-exam'>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExam, setSelectedExam] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Simular estatísticas do cliente
  const clientStats: ClientDashboardStats = {
    totalExams: mockExternalExamSubmissions.length,
    pendingAnalysis: mockExternalExamSubmissions.filter(e => e.status === 'em_analise_ia').length,
    approved: mockExternalExamSubmissions.filter(e => e.status === 'aprovado').length,
    returned: mockExternalExamSubmissions.filter(e => e.status === 'devolvido').length,
    lastUpload: mockExternalExamSubmissions[0]?.createdAt || ''
  };

  const filteredExams = mockExternalExamSubmissions.filter(exam => {
    const matchesSearch = exam.examType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.clientName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleViewDetails = (examId: string) => {
    const exam = mockExternalExamSubmissions.find(e => e.id === examId);
    if (exam) {
      setSelectedExam(exam);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedExam(null);
  };

  const handleExamSubmission = async (formData: any, files: File[], laudos: File[]) => {
    console.log('Exame submetido:', formData, files, laudos);
    // Aqui você implementaria a lógica de envio
    alert('Exame enviado com sucesso! Será analisado pela nossa equipe médica.');
    setActiveTab('dashboard');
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

  const getExamFiles = (examId: string) => {
    return mockExternalExamFiles.filter(file => file.submissionId === examId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-light to-primary-main bg-clip-text text-transparent">
                Carteira Digital
              </h1>
              <p className="text-gray-600 mt-2 text-lg">
                Dashboard do Cliente • Gerencie seus exames externos e acompanhe o status
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <KaiButton
                variant="outline"
                size="medium"
                onClick={() => setActiveTab('dashboard')}
                className={activeTab === 'dashboard' ? 'bg-primary-main text-white' : ''}
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Dashboard
              </KaiButton>
              
              <KaiButton
                variant="primary"
                size="medium"
                onClick={() => setActiveTab('add-exam')}
                className={activeTab === 'add-exam' ? 'bg-secondary-main' : ''}
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Adicionar Exame
              </KaiButton>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' ? (
          <div className="space-y-8">
            {/* Estatísticas da Carteira */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {[
                { label: 'Total de Exames', value: clientStats.totalExams, color: 'bg-blue-500', icon: '📋' },
                { label: 'Em Análise', value: clientStats.pendingAnalysis, color: 'bg-yellow-500', icon: '🔍' },
                { label: 'Aprovados', value: clientStats.approved, color: 'bg-green-500', icon: '✅' },
                { label: 'Devolvidos', value: clientStats.returned, color: 'bg-red-500', icon: '↩️' },
                { label: 'Último Upload', value: clientStats.lastUpload ? new Date(clientStats.lastUpload).toLocaleDateString('pt-BR') : 'N/A', color: 'bg-purple-500', icon: '📅' }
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

            {/* Barra de Pesquisa */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Buscar por tipo de exame ou local..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-main focus:border-primary-main"
                />
              </div>
            </div>

            {/* Lista de Exames */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                              <h3 className="text-xl font-semibold text-gray-900">
                Exames da Carteira ({filteredExams.length})
              </h3>
                <div className="flex space-x-2">
                  {['todos', 'enviado', 'em_analise_ia', 'em_revisao_medica', 'aprovado', 'devolvido'].map(status => (
                    <button
                      key={status}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        status === 'todos'
                          ? 'bg-primary-main text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {status === 'todos' ? 'Todos' : getStatusText(status)}
                    </button>
                  ))}
                </div>
              </div>

              {filteredExams.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredExams.map(exam => (
                    <ExamCard
                      key={exam.id}
                      exam={exam}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl text-gray-300 mb-4">📋</div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Nenhum exame encontrado
                  </h3>
                  <p className="text-gray-500 mb-6">
                    {searchTerm ? 'Tente ajustar os termos de busca.' : 'Comece adicionando seu primeiro exame externo.'}
                  </p>
                  {!searchTerm && (
                    <KaiButton
                      variant="primary"
                      size="medium"
                      onClick={() => setActiveTab('add-exam')}
                    >
                      Adicionar Primeiro Exame
                    </KaiButton>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Formulário de Adição de Exame */
          <ExamSubmissionForm
            examTypes={mockExamTypes}
            onSubmit={handleExamSubmission}
          />
        )}
      </div>

      {/* Modal de Detalhes do Exame */}
      {selectedExam && (
        <ExamDetailsModal
          exam={selectedExam}
          examFiles={getExamFiles(selectedExam.id)}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default ClientDashboard;
