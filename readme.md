# 🚀 FalarDev

**Ferramenta de Briefing e Coleta de Requisitos para Desenvolvedores**

[Como Funciona](#como-funciona) • [Funcionalidades](#funcionalidades) • [Fluxo de Trabalho](#fluxo-de-trabalho) • [Tecnologias](#tecnologias) • [Arquitetura](#arquitetura)

![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-6.x-47A248?logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)

---

## Objetivo do Projeto

O **FalarDev** é uma ferramenta profissional projetada para transformar conversas técnicas com clientes em **documentos de escopo estruturados e profissionais**.

### Missões Principais

1. **Captura Inteligente de Requisitos**
   - Converter diálogos informais em especificações técnicas claras
   - Estruturar informações dispersas em documentação profissional

2. **Ponte Técnico-Comercial**
   - Traduzir termos técnicos em benefícios comerciais perceptíveis
   - Alinhar expectativas do cliente com realidades de desenvolvimento

3. **Validação Formal**
   - Garantir compromisso mútuo através de assinaturas digitais
   - Documentar cronogramas e entregáveis acordados

---

## Como Funciona

### Conceito Central

O FalarDev opera como um **assistente de entrevista estruturada** que guia desenvolvedores através de conversas com clientes, garantindo que nenhum requisito crítico seja esquecido.

### Pilares Funcionais

```
┌─────────────────────────────────────────────────────────────┐
│                    FLUXO FALARDEV                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. SELEÇÃO DE ESPECIALIDADE                                │
│     └── Desenvolvedor escolhe sua área (Web/Mobile/UX)     │
│                                                             │
│  2. ENTREVISTA ESTRUTURADA                                  │
│     └── 10 perguntas padrão + perguntas dinâmicas          │
│                                                             │
│  3. CAPTURA DE CONTEXTO                                     │
│     └── Nome do projeto, cliente, prazos, escopo           │
│                                                             │
│  4. DOCUMENTAÇÃO AUTOMÁTICA                                 │
│     └── Geração de relatório profissional                  │
│                                                             │
│  5. VALIDAÇÃO COM ASSINATURAS                               │
│     └── 4 campos de assinatura (Início/Entrega × 2)      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Funcionalidades

### 📚 Trilhas de Especialidade

O sistema oferece **3 trilhas principais**, cada uma com perguntas especializadas:

| Trilha | Foco | Perguntas Padrão |
|--------|------|------------------|
| **💻 Desenvolvedor Web** | Sites, sistemas web, aplicações | 10 questões técnicas |
| **📱 Desenvolvedor Mobile** | Apps iOS e Android nativos | 10 questões técnicas |
| **🎨 UX/UI Designer** | Design de interface e experiência | 10 questões criativas |

### 📝 Sistema de Respostas Flexível

Cada pergunta suporta **3 modos de resposta**:

```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│   CHECKBOX      │  │     TEXTO       │  │     MISTO       │
│   (Seleção)     │  │   (Anotações)   │  │ (Checkbox +     │
│                 │  │                 │  │   Observações)  │
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ ☑ Item          │  │ Anotações       │  │ ☑ Item          │
│   confirmado    │  │ técnicas do     │  │   confirmado    │
│                 │  │ desenvolvedor   │  │                 │
│                 │  │                 │  │ Anotações:      │
│                 │  │                 │  │ [Campo texto]   │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

### ➕ Expansão Dinâmica

Durante a entrevista, o desenvolvedor pode:
- **Adicionar perguntas personalizadas** via botão "+ Adicionar Pergunta"
- **Remover perguntas extras** se necessário
- Cada pergunta extra mantém os mesmos formatos de resposta (Checkbox/Texto/Misto)

### 📅 Gestão de Prazos

Sistema de definição manual de cronograma:

| Campo | Descrição |
|-------|-----------|
| **Data de Início** | Quando o desenvolvimento começa |
| **Data de Entrega** | Prazo final acordado com cliente |

> ⚠️ **Nota**: As datas são definidas pelo desenvolvedor no momento da negociação, não calculadas automaticamente.

### ✍️ Sistema de Assinaturas

Quatro campos de validação no documento final:

```
┌─────────────────────┐    ┌─────────────────────┐
│  🤝 ABERTURA        │    │  🎯 ENTREGA         │
├─────────────────────┤    ├─────────────────────┤
│                     │    │                     │
│  Cliente            │    │  Cliente            │
│  _____________      │    │  _____________      │
│  Data: __/__/____   │    │  Data: __/__/____   │
│                     │    │                     │
│  Desenvolvedor      │    │  Desenvolvedor      │
│  _____________      │    │  _____________      │
│  Data: __/__/____   │    │  Data: __/__/____   │
│                     │    │                     │
└─────────────────────┘    └─────────────────────┘
```

### 📄 Produto Final (Output)

O sistema gera um **Relatório de Escopo de Projeto** contendo:

1. **Resumo Executivo**
   - Nome do projeto e cliente
   - Categoria/especialidade selecionada
   - Data do briefing

2. **Cronograma**
   - Data de início acordada
   - Data de entrega prevista

3. **Contexto do Projeto**
   - Descrição geral do escopo
   - Objetivos principais

4. **Requisitos Detalhados**
   - Lista completa de itens marcados/não marcados
   - Anotações técnicas do desenvolvedor
   - Perguntas extras adicionadas

5. **Obrigações das Partes**
   - Compromissos do cliente (fornecer conteúdo, feedback)
   - Compromissos do desenvolvedor (entregas, prazos)

6. **Campos de Assinatura**
   - 4 campos para validação física/digital

**Formatos de Exportação:**
- **Copiar**: Área de transferência (para WhatsApp, Email)
- **Download**: Documento Word `.docx` formatado com tabela de respostas e campos de assinatura
- **Imprimir**: Layout otimizado para impressão

---

## 🔄 Fluxo de Trabalho do Usuário

### Para o Desenvolvedor

```
┌──────────┐
│  LOGIN   │ ───────────────────────────────────────┐
└────┬─────┘                                          │
     │                                                │
     ▼                                                │
┌──────────────────┐                                  │
│ SELECIONAR       │  ┌──────────────────────────┐   │
│ ESPECIALIDADE    │◄─┤ Web │ Mobile │ UX/UI    │   │
│                  │  └──────────────────────────┘   │
└────────┬─────────┘                                 │
         │                                           │
         ▼                                           │
┌─────────────────────────────────────────────┐     │
│             FORMULÁRIO DINÂMICO             │     │
├─────────────────────────────────────────────┤     │
│                                             │     │
│  1. Contexto do Cliente                     │     │
│     ├── Nome do Cliente                     │     │
│     ├── Nome do Projeto                     │     │
│     └── Descrição do Escopo                 │     │
│                                             │     │
│  2. Controle de Prazos                      │     │
│     ├── Data de Início                      │     │
│     └── Data de Entrega                     │     │
│                                             │     │
│  3. 10 Perguntas Padrão                     │     │
│     ├── ☑ Checkbox + Anotações             │     │
│     ├── ☑ Checkbox + Anotações             │     │
│     └── ... (10 total)                      │     │
│                                             │     │
│  [+ Adicionar Pergunta Extra]               │     │
│                                             │     │
│  4. Perguntas Extras (opcional)             │     │
│     └── Pergunta personalizada              │     │
│         ├── ☑ Checkbox + Anotações         │     │
│         └── [✕ Remover]                     │     │
│                                             │     │
└──────────────────┬──────────────────────────┘     │
                   │                                │
                   ▼                                │
         ┌───────────────────┐                      │
         │  GERAR RELATÓRIO  │──────────────────────┘
         └─────────┬─────────┘
                   │
                   ▼
┌─────────────────────────────────────────────┐
│         RELATÓRIO DE ESCOPO                 │
├─────────────────────────────────────────────┤
│                                             │
│  📋 Resumo                                  │
│  📅 Prazos                                  │
│  📝 Requisitos                              │
│  ✍️ Assinaturas (4 campos)                │
│                                             │
│  [📋 Copiar] [💾 Download] [🖨️ Imprimir]   │
│                                             │
└─────────────────────────────────────────────┘
```

### Para o Cliente (Visão do Documento)

```
┌─────────────────────────────────────────────┐
│          RELATÓRIO DE ESCOPO                │
│              FalarDev                       │
├─────────────────────────────────────────────┤
│                                             │
│ PROJETO:    [Nome do Projeto]               │
│ CLIENTE:    [Nome do Cliente]               │
│ CATEGORIA:  Desenvolvimento Web             │
│ DATA:       22/04/2026                      │
│                                             │
├─────────────────────────────────────────────┤
│ PRAZOS:                                     │
│ • Início:   01/05/2026                      │
│ • Entrega:  30/06/2026                      │
├─────────────────────────────────────────────┤
│ CONTEXTO:                                   │
│ [Descrição detalhada do projeto...]         │
├─────────────────────────────────────────────┤
│ REQUISITOS:                                 │
│                                             │
│ 1. ✅ Qual objetivo principal?              │
│    Anotação: Criar site institucional       │
│                                             │
│ 2. ❌ Integração com pagamento?             │
│    Anotação: Não necessário na fase 1       │
│                                             │
│ 3. ✅ Design responsivo?                    │
│    Anotação: Mobile-first approach          │
│                                             │
│ ...                                         │
├─────────────────────────────────────────────┤
│ ASSINATURAS:                                │
│                                             │
│ Início:                Entrega:             │
│ Cliente: ____          Cliente: ____        │
│ Data: __/__/____       Data: __/__/____    │
│                                             │
│ Dev: ____              Dev: ____            │
│ Data: __/__/____       Data: __/__/____    │
│                                             │
└─────────────────────────────────────────────┘
```

---

## 💻 Tecnologias

### Stack MERN

```
MERN STACK
════════════════════════════════════════════════════════

  FRONT-END                    BACK-END
  ┌─────────────┐              ┌─────────────┐
  │  React 18   │◄────────────►│  Node.js 18 │
  │  (Vite)     │   REST API   │  (Express)  │
  └─────────────┘              └─────────────┘
         │                            │
         ▼                            ▼
  ┌─────────────┐              ┌─────────────┐
  │ React Router│              │  MongoDB 6  │
  │ Axios       │              │  (Mongoose) │
  │ docx.js     │              │             │
  │ Context API │              │             │
  └─────────────┘              └─────────────┘

════════════════════════════════════════════════════════
```

### Detalhamento Tecnológico

| Camada | Tecnologia | Propósito |
|--------|------------|-----------|
| **Frontend** | React 18 | Interface de usuário componentizada |
| **Roteamento** | React Router v6 | Navegação SPA |
| **Estado** | Context API + useReducer | Gerenciamento global |
| **HTTP** | Axios | Comunicação com API |
| **Geração Word** | docx.js (CDN) | Exportação de relatórios em .docx |
| **Estilos** | CSS Modules + Linhagem Spark | Design consistente |
| **Backend** | Node.js + Express | API REST |
| **Banco** | MongoDB + Mongoose | Persistência de dados |
| **Auth** | JWT | Autenticação segura |

### Linhagem Spark (Branding)

Sistema de design próprio para consistência visual:

```
SPARK DESIGN SYSTEM
├── Cores
│   ├── Primary: #667eea (Roxo)
│   ├── Secondary: #764ba2 (Violeta)
│   ├── Accent: #f093fb (Rosa)
│   └── Neutros: Preto/Cinza/Branco
├── Tipografia
│   └── Inter (Google Fonts)
├── Componentes
│   ├── Cards com glassmorphism
│   ├── Botões com gradientes
│   └── Formulários com focus states
└── Animações
    ├── FadeInUp (entrada)
    ├── Slide transitions
    └── Hover effects
```

---

## 🏗️ Arquitetura

### Estrutura de Pastas

```
falardev/
│
├── 📁 frontend/                 # Aplicação React
│   ├── 📁 public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── logo.png
│   │
│   ├── 📁 src/
│   │   ├── 📁 components/       # Componentes reutilizáveis
│   │   │   ├── 📁 ui/          # Botões, Inputs, Cards
│   │   │   ├── 📁 forms/       # Formulários de pergunta
│   │   │   └── 📁 layout/      # Header, Footer, Navigation
│   │   │
│   │   ├── 📁 pages/           # Páginas da aplicação
│   │   │   ├── Home.jsx        # Seleção de especialidade
│   │   │   ├── Briefing.jsx    # Formulário dinâmico
│   │   │   └── Report.jsx      # Relatório final
│   │   │
│   │   ├── 📁 contexts/        # Context API
│   │   │   ├── BriefingContext.jsx
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── 📁 hooks/           # Custom Hooks
│   │   │   ├── useBriefing.js
│   │   │   └── useToast.js
│   │   │
│   │   ├── 📁 services/        # Chamadas API
│   │   │   └── api.js
│   │   │
│   │   ├── 📁 styles/          # Estilos globais
│   │   │   ├── spark-theme.css
│   │   │   └── globals.css
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── 📁 backend/                  # API Node.js
│   ├── 📁 src/
│   │   ├── 📁 config/
│   │   │   └── database.js      # Conexão MongoDB
│   │   │
│   │   ├── 📁 controllers/
│   │   │   ├── briefingController.js
│   │   │   └── authController.js
│   │   │
│   │   ├── 📁 models/
│   │   │   ├── Briefing.js
│   │   │   ├── User.js
│   │   │   └── Category.js
│   │   │
│   │   ├── 📁 routes/
│   │   │   ├── briefingRoutes.js
│   │   │   └── authRoutes.js
│   │   │
│   │   ├── 📁 middleware/
│   │   │   └── auth.js
│   │   │
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env
│
├── 📁 docs/                     # Documentação
│   ├── README.md
│   └── documentacao-tecnica.md
│
└── docker-compose.yml           # Orquestração
```

### Diagrama de Componentes React

```
App
│
├── Router
│   │
│   ├── Route path="/"
│   │   └── HomePage
│   │       ├── Header
│   │       ├── Logo
│   │       └── CategoryGrid
│   │           └── CategoryCard × 3
│   │
│   ├── Route path="/briefing/:category"
│   │   └── BriefingPage
│   │       ├── BackButton
│   │       ├── ProgressBar
│   │       ├── ClientContextForm
│   │       ├── DeadlineForm
│   │       ├── QuestionList
│   │       │   └── QuestionCard × 10
│   │       ├── AddQuestionButton
│   │       └── GenerateReportButton
│   │
│   └── Route path="/report"
│       └── ReportPage
│           ├── ReportHeader
│           ├── ReportSummary
│           ├── ReportContext
│           ├── ReportRequirements
│           ├── ReportSignatures
│           └── ReportActions
│               ├── CopyButton
│               ├── DownloadButton
│               └── PrintButton
│
└── ToastContainer (Global)
```

### Modelos de Dados (MongoDB)

**Collection: Category**
- id: Identificador único (web, mobile, ux)
- nome: Nome exibido
- descricao: Descrição da categoria
- perguntas: Array com 10 perguntas padrão
  - id: Identificador da pergunta
  - pergunta: Texto da questão
  - tipo: checkbox | texto | misto

**Collection: Briefing**
- userId: Referência ao desenvolvedor
- categoriaId: Categoria selecionada
- cliente: Nome da empresa/cliente
- projeto: Nome do projeto
- contexto: Descrição detalhada
- dataInicio: Data de início (ISO)
- dataEntrega: Data de entrega (ISO)
- respostas: Array de respostas
  - perguntaId: ID da pergunta
  - pergunta: Texto (snapshot)
  - marcado: Boolean (checkbox)
  - anotacao: Texto da resposta
  - tipo: padrao | extra
- status: rascunho | finalizado

**Collection: User**
- nome: Nome do desenvolvedor
- email: Email único
- senha: Hash bcrypt
- especialidade: web | mobile | ux

---

## 🚀 Instalação e Execução

### Pré-requisitos

- Node.js 18+
- MongoDB 6+
- npm ou yarn

### Passo a Passo

```bash
# 1. Clone o repositório
git clone https://github.com/seuusuario/falardev.git
cd falardev

# 2. Configure o Backend
cd backend
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# Edite .env com suas credenciais MongoDB

# 4. Inicie o servidor
npm run dev
# Servidor rodando em http://localhost:5000

# 5. Configure o Frontend (novo terminal)
cd ../frontend
npm install
npm run dev
# Aplicação em http://localhost:5173
```

### Docker (Opcional)

```bash
# Execute tudo com Docker Compose
docker-compose up -d

# Aplicações disponíveis em:
# Frontend: http://localhost:3000
# Backend:  http://localhost:5000
# MongoDB:  localhost:27017
```

---

## 📊 Roadmap

### Fase 1 - MVP ✅
- [x] 3 trilhas de especialidade
- [x] 10 perguntas padrão por trilha
- [x] Formulário dinâmico com 3 formatos de resposta
- [x] Perguntas extras personalizáveis
- [x] Controle de prazos manual
- [x] 4 campos de assinatura
- [x] Exportação (copiar/download)

### Fase 2 - Aprimoramentos 🚧
- [ ] Autenticação de usuários (JWT)
- [ ] Persistência em MongoDB
- [ ] Histórico de briefings
- [ ] Templates personalizáveis
- [ ] Exportação PDF
- [ ] Assinatura digital

### Fase 3 - Escalação 📈
- [ ] Dashboard analítico
- [ ] Integração com ferramentas (Trello, Jira)
- [ ] API pública
- [ ] Versão mobile nativa
- [ ] Multi-idioma

---

## 🤝 Contribuição

Contribuições são bem-vindas! Siga o fluxo:

1. Fork o projeto
2. Crie sua branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Add: nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto está licenciado sob a **MIT License**.

---

## 👨‍💻 Contato

**FalarDev** - Transformando conversas em escopo profissional

- Website: [falardev.com](https://falardev.com)
- Email: contato@falardev.com
- LinkedIn: FalarDev

---

Feito com 💜 para desenvolvedores profissionais
