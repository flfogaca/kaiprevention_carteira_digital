import React, { useState } from 'react';
import { mockExternalExamSubmissions } from '../mocks/data';
import ExamCard from '../components/exam/ExamCard';
import KaiButton from '../components/ui/KaiButton';

const PatientExamWallet: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'todos' | 'externos' | 'internos'>('todos');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExams = mockExternalExamSubmissions.filter(exam => {
    const matchesSearch = exam.examType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.clientName.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'externos') return matchesSearch;
    if (activeTab === 'internos') return false; // Por enquanto só temos externos
    return matchesSearch; // 'todos'
  });

  const handleViewDetails = (examId: string) => {
    console.log('Visualizar detalhes do exame:', examId);
    // Aqui você pode navegar para a tela de detalhes
  };

  const handleAddExternalExam = () => {
    console.log('Adicionar exame externo');
    // Aqui você pode navegar para o wizard de adição
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Carteira de Exames
              </h1>
              <p className="text-gray-600 mt-1">
                Gerencie seus exames internos e externos
              </p>
            </div>
            
            <KaiButton
              variant="primary"
              size="large"
              onClick={handleAddExternalExam}
            >
              + Adicionar Exame Externo
            </KaiButton>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'todos', label: 'Todos os Exames', count: mockExternalExamSubmissions.length },
              { id: 'externos', label: 'Exames Externos', count: mockExternalExamSubmissions.length },
              { id: 'internos', label: 'Exames Internos', count: 0 }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`
                  py-2 px-1 border-b-2 font-medium text-sm
                  ${activeTab === tab.id
                    ? 'border-primary-main text-primary-main'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                {tab.label}
                <span className="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2.5 rounded-full text-xs font-medium">
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Barra de Pesquisa */}
        <div className="mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Buscar por tipo de exame ou paciente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-main focus:border-primary-main"
            />
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total de Exames', value: mockExternalExamSubmissions.length, color: 'bg-blue-500' },
            { label: 'Em Análise', value: mockExternalExamSubmissions.filter(e => e.status === 'em_analise_ia').length, color: 'bg-yellow-500' },
            { label: 'Em Revisão', value: mockExternalExamSubmissions.filter(e => e.status === 'em_revisao_medica').length, color: 'bg-orange-500' },
            { label: 'Aprovados', value: mockExternalExamSubmissions.filter(e => e.status === 'aprovado').length, color: 'bg-green-500' }
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`flex-shrink-0 w-8 h-8 ${stat.color} rounded-md flex items-center justify-center`}>
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lista de Exames */}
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
                onClick={handleAddExternalExam}
              >
                Adicionar Primeiro Exame
              </KaiButton>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientExamWallet;
