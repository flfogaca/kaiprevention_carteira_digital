import React, { useState } from 'react';
import ClientDashboard from './pages/ClientDashboard';
import MedicalDashboard from './pages/MedicalDashboard';
import KaiButton from './components/ui/KaiButton';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState<'client' | 'medical'>('client');

  return (
    <div className="App">
      {/* Navigation Principal */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-8">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-light to-primary-main bg-clip-text text-transparent">
                KaiPrevention
              </h1>
              
              {/* Seletor de Visão */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setCurrentView('client')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    currentView === 'client'
                      ? 'bg-white text-primary-main shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  👤 Visão Cliente
                </button>
                <button
                  onClick={() => setCurrentView('medical')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    currentView === 'medical'
                      ? 'bg-white text-primary-main shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  🏥 Visão Médico
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm text-gray-600">
                  {currentView === 'client' ? 'Cliente Logado' : 'Médico Logado'}
                </p>
                <p className="font-medium text-gray-900">
                  {currentView === 'client' ? 'Maria Silva Santos' : 'Dr. Carlos Eduardo Mendes'}
                </p>
                <p className="text-xs text-gray-500">
                  {currentView === 'client' ? 'Cliente' : 'Radiologia - CRM: 12345-SP'}
                </p>
              </div>
              
              <KaiButton
                variant="outline"
                size="small"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Perfil
              </KaiButton>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo das Visões */}
      {currentView === 'client' ? (
        /* Visão Cliente */
        <ClientDashboard />
      ) : (
        /* Visão Médico */
        <MedicalDashboard />
      )}
    </div>
  );
}

export default App;
