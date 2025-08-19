# Kai Prevention - Protótipo de Compartilhamento de Exames Externos

Este é um protótipo mockado do módulo **Compartilhamento de Exames Externos** para o app KaiPrevention, desenvolvido em React + TypeScript com Tailwind CSS.

## 🎯 Objetivo

Demonstrar a funcionalidade de permitir que pacientes compartilhem exames externos e médicos os revisem, com análise de IA integrada.

## 🚀 Funcionalidades Implementadas

### Para Pacientes:
- ✅ Carteira de Exames com visualização de status
- ✅ Filtros por tipo de exame
- ✅ Busca por nome ou tipo
- ✅ Estatísticas visuais
- ✅ Cards informativos com detalhes

### Componentes Criados:
- ✅ KaiButton (replicando design da landing page)
- ✅ ExamStatusChip (status coloridos)
- ✅ ExamCard (card de exame completo)
- ✅ UploadDropzone (upload com drag & drop)
- ✅ AIInsightChip (insights da IA)

## 🎨 Design System

- **Paleta de Cores**: Replicada da landing page KaiPrevention
- **Componentes**: Seguindo padrões visuais existentes
- **Responsivo**: Mobile-first com Tailwind CSS
- **Tipografia**: Fonte Poppins

## 🛠️ Tecnologias

- React 18 + TypeScript
- Tailwind CSS (configuração customizada)
- Componentes funcionais com hooks
- Dados mockados para demonstração

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── ui/           # Componentes base (KaiButton)
│   ├── exam/         # Componentes de exame
│   └── forms/        # Componentes de formulário
├── pages/            # Telas principais
├── types/            # Tipos TypeScript
├── mocks/            # Dados mockados
└── index.css         # Estilos Tailwind
```

## 🚀 Como Executar

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desenvolvimento:**
   ```bash
   npm start
   ```

3. **Acessar no navegador:**
   ```
   http://localhost:3000
   ```

## 📱 Telas Implementadas

### Carteira de Exames (PatientExamWallet)
- Visão geral de todos os exames
- Filtros por status
- Busca inteligente
- Estatísticas visuais
- Cards informativos

## 🔮 Próximos Passos

- [ ] Wizard de adição de exame externo
- [ ] Tela de detalhes do exame
- [ ] Painel médico para revisão
- [ ] Viewer mockado para imagens/PDFs
- [ ] Sistema de navegação entre telas

## 🎨 Paleta de Cores

- **Primary**: `#A9DC93` → `#FF8046` (gradiente)
- **Secondary**: `#ff6b35` → `#f7931e` (gradiente)
- **Contraste**: `#7e5130`
- **Cinza Escuro**: `#8b8078`
- **Laranja Pastel**: `#ede2e1`

## 📝 Dados Mockados

O sistema inclui dados fictícios para demonstração:
- Pacientes com exames
- Diferentes status de exame
- Análises de IA simuladas
- Arquivos de exemplo

---

**Desenvolvido para KaiPrevention** 🏥
*Protótipo para validação de funcionalidades*
