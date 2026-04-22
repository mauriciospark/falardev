# Documentação Técnica - FalarDev

## Índice

1. [Visão Geral da Arquitetura](#visão-geral-da-arquitetura)
2. [Modelo de Dados](#modelo-de-dados)
3. [Fluxo de Usuário](#fluxo-de-usuário)
4. [Componentes do Sistema](#componentes-do-sistema)
5. [API REST](#api-rest)
6. [Sistema de Formulários](#sistema-de-formulários)
7. [Relatório e Exportação](#relatório-e-exportação)
8. [Linhagem Spark (Design System)](#linhagem-spark-design-system)
9. [Deploy e Infraestrutura](#deploy-e-infraestrutura)

---

## Visão Geral da Arquitetura

### Arquitetura MERN Stack

O FalarDev utiliza a stack MERN completa, organizada em três camadas principais:

**Camada de Apresentação (Frontend)**
- React 18 como biblioteca de interface
- Vite como bundler e dev server
- React Router v6 para navegação SPA
- Context API para gerenciamento de estado global
- Axios para comunicação HTTP
- CSS Modules para estilização scoped

**Camada de Aplicação (Backend)**
- Node.js como runtime
- Express como framework web
- JWT para autenticação stateless
- Controllers organizados por domínio
- Middleware para validação e autorização

**Camada de Persistência (Database)**
- MongoDB como banco de dados documental
- Mongoose como ODM para modelagem
- Três collections principais: Users, Briefings, Categories

A comunicação entre Frontend e Backend ocorre via REST API com formato JSON. O Frontend consome endpoints HTTP padronizados, recebendo respostas estruturadas que alimentam o estado da aplicação React.

### Padrões Arquiteturais

| Padrão | Implementação | Propósito |
|--------|---------------|-----------|
| MVC | Models (Mongoose) + Views (React) + Controllers (Express) | Separação de responsabilidades |
| Context API | React Context + useReducer | Gerenciamento de estado global |
| Repository | Mongoose Models | Abstração de acesso a dados |
| DTO | Request/Response objects | Validação e transformação de dados |

### Fluxo de Dados

O fluxo de dados segue um padrão unidirecional com feedback:

1. Usuário realiza uma ação na interface (clique, digitação)
2. Componente React dispara uma action para o Context
3. Reducer processa a action e atualiza o estado global
4. Estado atualizado é persistido no localStorage (backup local)
5. Se necessário, service layer realiza chamada API
6. Backend valida, processa e retorna resposta
7. Frontend atualiza UI com nova informação
8. Sistema de Toast notifica usuário sobre resultado

---

## Modelo de Dados

### Schema MongoDB

#### Collection: Users

Esta collection armazena os dados dos desenvolvedores cadastrados.

Campos principais:
- email: String único, indexado para busca rápida
- password: String contendo hash bcrypt da senha
- nome: String com nome completo do desenvolvedor
- avatar: String opcional com URL da imagem de perfil
- especialidade: Enum restrito aos valores web, mobile, ux
- settings: Objeto aninhado contendo preferências do usuário
  - tema: light ou dark
  - notificacoes: Boolean habilitando/desabilitando alertas
- createdAt: Date de criação do registro
- updatedAt: Date da última modificação

#### Collection: Categories

Esta collection define as trilhas de especialidade disponíveis.

Campos principais:
- slug: String identificadora única (web, mobile, ux)
- nome: String exibido na interface
- descricao: String explicando o foco da categoria
- icone: String com identificador visual
- cor: String hexadecimal para theming
- perguntas: Array de documentos embedados contendo as 10 perguntas padrão
  - ordem: Number de 1 a 10 definindo sequência
  - texto: String com a pergunta em si
  - tipo: Enum definindo formato de resposta (checkbox, texto, misto)
  - obrigatoria: Boolean indicando se deve ser respondida
  - dica: String opcional com texto de ajuda
- ativa: Boolean controlando visibilidade
- ordemExibicao: Number para ordenação manual

#### Collection: Briefings

Esta collection armazena todos os documentos de briefing criados.

Campos principais:
- userId: ObjectId referenciando o desenvolvedor criador
- categoryId: ObjectId referenciando a categoria selecionada

Contexto do projeto:
- contexto.cliente: String com nome da empresa
- contexto.projeto: String com título do projeto
- contexto.descricao: String detalhando escopo

Cronograma:
- prazos.inicio: Date com data de início
- prazos.entrega: Date com data final

Respostas (estrutura aninhada):
- respostas.padrao: Array com 10 objetos de resposta
  - perguntaId: ObjectId referenciando a pergunta original
  - perguntaTexto: String com snapshot do texto (evita perda se pergunta mudar)
  - tipoResposta: Enum indicando formato
  - checkboxMarcado: Boolean indicando seleção
  - textoResposta: String com anotações
  - respondidoEm: Date da última modificação
- respostas.extras: Array dinâmico de perguntas adicionadas
  - ordem: Number sequencial
  - textoPersonalizado: String com pergunta criada pelo usuário
  - demais campos idênticos ao array padrao

Status e Controle:
- status: Enum com valores rascunho, finalizado, arquivado
- assinaturas: Objeto aninhado com 4 campos de validação
  - inicio.cliente: Objeto com nome, status de assinatura e data
  - inicio.desenvolvedor: Idem
  - entrega.cliente: Idem
  - entrega.desenvolvedor: Idem
- exports: Array registrando cada exportação realizada
  - tipo: Enum indicando formato (clipboard, docx, pdf)
  - geradoEm: Date do evento
  - ipAddress: String opcional para auditoria

Metadados:
- createdAt: Date de criação
- updatedAt: Date de última modificação
- finalizadoAt: Date opcional de finalização

### Relacionamentos

Users (1) ---< (N) Briefings >--- (1) Categories

Um desenvolvedor pode ter múltiplos briefings. Cada briefing pertence a uma categoria. Os relacionamentos são implementados via ObjectId references, não por embedação completa, permitindo consistência de dados e queries eficientes.

---

## Fluxo de Usuário

### Diagrama de Estados

O usuário transita pelos seguintes estados durante o uso da aplicação:

Estado Inicial: Login
- Transição para: Dashboard (autenticação bem-sucedida)
- Transição para: Registro (novo usuário)
- Transição para: Recuperação de Senha (esqueceu credenciais)

Estado: Dashboard
- Transição para: Briefing Web (seleção de categoria)
- Transição para: Briefing Mobile (seleção de categoria)
- Transição para: Briefing UX/UI (seleção de categoria)

Estado: Formulário Ativo (qualquer categoria)
- Subestados sequenciais:
  1. Preenchimento de Contexto (cliente, projeto, descrição)
  2. Definição de Prazos (início, entrega)
  3. Resposta às 10 Perguntas Padrão
  4. Adição Opcional de Perguntas Extras
- Transição para: Relatório Preview (ao clicar em Gerar)
- Transição de retorno: Dashboard (cancelar)

Estado: Relatório Preview
- Ações disponíveis:
  - Copiar para clipboard (texto plano)
  - Download como documento Word (.docx)
  - Imprimir documento
  - Voltar para edição

### Fluxo de Dados - Criar Briefing

**Etapa 1: Seleção de Categoria**
O sistema deve consultar o endpoint de categorias, recuperando todas as trilhas ativas com suas respectivas 10 perguntas padrão. Os dados retornados populam o estado global do Context API.

**Etapa 2: Iniciar Briefing**
O sistema deve criar um novo documento no estado rascunho, vinculado ao usuário logado e à categoria selecionada. As 10 perguntas padrão são instanciadas no array de respostas com valores vazios.

**Etapa 3: Preencher Formulário**
A cada interação do usuário (marcar checkbox, digitar anotação), o sistema deve:
- Atualizar o estado local imediatamente para feedback visual
- Salvar cópia de segurança no localStorage (auto-save)
- Validar formato dos dados inseridos
- Acumular alterações para envio batch ao backend

**Etapa 4: Finalizar**
O sistema deve validar campos obrigatórios (cliente, projeto, prazos, mínimo de 3 respostas). Se válido, altera status para finalizado, registrando timestamp. Caso contrário, exibe mensagens de erro específicas por campo.

---

## Componentes do Sistema

### Organização de Componentes React

A estrutura de componentes segue atomic design com quatro níveis:

**Nível 1: UI Atômicos**
Componentes reutilizáveis sem dependências de negócio:
- Button: Suporta variantes primário, secundário, outline, ghost
- Input: Campo de texto com validação inline
- Checkbox: Controle booleano com estado visual
- TextArea: Campo multilinha redimensionável
- Card: Container com sombra, borda e padding configuráveis
- Badge: Indicador visual de status
- Toast: Notificação temporária com ícone e mensagem
- Spinner: Indicador de carregamento

**Nível 2: Formulários**
Componentes especializados em entrada de dados:
- ClientContextForm: Agrupa inputs de nome do cliente, nome do projeto e descrição do escopo
- DeadlineForm: Dois inputs de data com validação cruzada (entrega deve ser posterior ao início)
- QuestionCard: Representa uma única pergunta com seus controles de resposta
- QuestionList: Container virtualizado que renderiza array de QuestionCards
- DynamicQuestion: Versão especial de QuestionCard para perguntas extras, inclui botão de remoção
- AddQuestionButton: Botão de ação para inserir nova pergunta dinâmica

**Nível 3: Layout**
Componentes estruturais da página:
- Header: Cabeçalho com navegação principal e identidade visual
- Footer: Rodapé com links e informações institucionais
- Container: Wrapper centralizado com largura máxima responsiva

**Nível 4: Relatório**
Componentes de visualização do documento final:
- ReportHeader: Exibe título, cliente, categoria e data
- ReportSummary: Lista cronograma com datas formatadas
- ReportContext: Bloco de texto com descrição completa
- ReportRequirements: Lista todas as respostas organizadas por tipo (padrão/extras)
- ReportSignatures: Layout dos 4 campos de assinatura com linhas para preenchimento manual
- ReportActions: Barra de ferramentas com botões de exportação

### Pages (Telas)

HomePage: Página inicial apresentando as 3 categorias em cards clicáveis. Cada card exibe ícone, título e descrição breve.

BriefingPage: Tela principal do formulário dinâmico. Dividida em seções sequenciais: Contexto, Prazos, Perguntas. Inclui barra de progresso indicando preenchimento.

ReportPage: Tela de preview do relatório gerado. Layout otimizado para leitura e impressão. Botões de ação fixos no topo.

### Context API

BriefingContext: Provedor global do estado do formulário. Contém:
- Estado atual do briefing em edição
- Funções de atualização granular por campo
- Persistência automática no localStorage
- Validação de integridade dos dados

AuthContext: Gerencia autenticação do usuário:
- Token JWT atual
- Dados do usuário logado
- Funções de login/logout
- Proteção de rotas privadas

ToastContext: Sistema de notificações:
- Fila de mensagens pendentes
- Configuração de duração e tipo
- Posicionamento na tela

### Custom Hooks

useBriefing: Hook de conveniência para acesso ao BriefingContext, encapsulando lógica de CRUD local.

useAuth: Hook de conveniência para AuthContext, fornecendo estado de autenticação e funções de sessão.

useToast: Hook para disparar notificações a partir de qualquer componente.

useApi: Hook genérico para chamadas HTTP, incluindo estado de loading, erro e retry automático.

useLocalStorage: Hook para sincronização bidirecional entre estado React e localStorage do navegador.

### Services

api: Configuração centralizada do Axios com:
- Base URL do backend
- Interceptores para injeção de token JWT
- Interceptores de resposta para tratamento global de erros
- Timeout configurável

briefingService: Funções especializadas para operações CRUD de briefings.

categoryService: Funções para consulta de categorias disponíveis.

authService: Funções para autenticação (login, registro, renovação de token).

---

## API REST

### Endpoints de Autenticação

POST /api/auth/register
- Propósito: Criar novo usuário
- Payload: email, password, nome, especialidade
- Resposta: Token JWT e dados do usuário criado
- Restrições: Email deve ser único, senha mínimo 8 caracteres

POST /api/auth/login
- Propósito: Autenticar usuário existente
- Payload: email, password
- Resposta: Token JWT válido por 7 dias
- Erros: 401 para credenciais inválidas

POST /api/auth/logout
- Propósito: Invalidar token atual
- Headers: Authorization Bearer {token}
- Ação: Adiciona token à blacklist (até expiração natural)

GET /api/auth/me
- Propósito: Recuperar dados do usuário logado
- Headers: Authorization Bearer {token}
- Resposta: Objeto completo do usuário (sem senha)

### Endpoints de Categorias

GET /api/categories
- Propósito: Listar todas as categorias ativas
- Resposta: Array de objetos de categoria com perguntas embedadas
- Cache: Resposta cacheável por 1 hora (dados raramente mudam)

GET /api/categories/:slug
- Propósito: Obter detalhes de categoria específica
- Parâmetro: slug (web, mobile, ux)
- Resposta: Objeto completo da categoria

### Endpoints de Briefings

GET /api/briefings
- Propósito: Listar briefings do usuário logado
- Query params: status (filtro opcional), page, limit
- Resposta: Array paginado de briefings resumidos
- Ordenação: Mais recentes primeiro

POST /api/briefings
- Propósito: Criar novo briefing em rascunho
- Payload: categoryId
- Resposta: Objeto briefing criado com array de respostas vazias
- Ação: Valida existência da categoria e permissões do usuário

GET /api/briefings/:id
- Propósito: Obter briefing específico completo
- Parâmetro: id do MongoDB
- Resposta: Objeto completo com todos os campos
- Segurança: Verifica se usuário é proprietário

PATCH /api/briefings/:id
- Propósito: Atualizar dados do briefing
- Payload: contexto, prazos, respostas (parciais ou completos)
- Validação: Verifica integridade dos dados antes de persistir
- Resposta: Objeto atualizado

DELETE /api/briefings/:id
- Propósito: Remover briefing permanentemente
- Restrição: Apenas briefings em rascunho podem ser deletos

POST /api/briefings/:id/finalize
- Propósito: Finalizar briefing (mudar status)
- Validação: Verifica preenchimento mínimo obrigatório
- Ação: Gera timestamp de finalização

POST /api/briefings/:id/duplicate
- Propósito: Criar cópia do briefing como novo rascunho
- Resposta: Novo ID de briefing clonado

### Middleware

Autenticação JWT:
O sistema deve verificar a presença do header Authorization em cada requisição protegida. O token deve ser extraído, validado quanto à assinatura e expiração. O userId decodificado deve ser anexado ao objeto de requisição para uso pelos controllers.

Caso o token esteja ausente, o sistema deve retornar erro 401. Caso o token seja inválido ou expirado, o sistema deve retornar erro 403.

Validação de Entrada:
O sistema deve validar todos os campos recebidos conforme regras de negócio antes de processar. Campos obrigatórios ausentes devem gerar erro 400 com descrição específica. Tipos de dados incorretos devem ser rejeitados. Datas devem ser validadas quanto à consistência (entrega posterior ao início).

---

## Sistema de Formulários

### Tipos de Resposta

O sistema suporta três formatos de captura de resposta, configuráveis por pergunta:

Modo Checkbox:
- Apresenta caixa de seleção única
- Estado: marcado ou desmarcado
- Uso ideal: Confirmação rápida de itens (sim/não)
- Persistência: Valor booleano

Modo Texto:
- Apresenta área de texto multilinha
- Aceita entrada livre do usuário
- Uso ideal: Anotações técnicas detalhadas
- Persistência: String (limite 1000 caracteres)
- Validação: Sanitização contra XSS (remoção de tags HTML)

Modo Misto (Checkbox + Texto):
- Combina os dois anteriores em um único bloco
- Checkbox principal para confirmação
- Textarea secundária para detalhamento
- Uso ideal: Itens que precisam de contexto adicional
- Persistência: Objeto com ambos os valores

### Perguntas Dinâmicas

Adição de Pergunta Extra:
Quando o usuário clica no botão de adicionar, o sistema deve:
1. Gerar identificador único temporário
2. Determinar próxima ordem sequencial
3. Inserir novo objeto no array de extras com valores padrão
4. Renderizar novo QuestionCard na interface
5. Focar automaticamente no campo de texto da pergunta

Remoção de Pergunta Extra:
Quando o usuário clica no botão de remover, o sistema deve:
1. Confirmar ação se houver dados preenchidos
2. Remover objeto do array de extras
3. Reordenar índices dos itens restantes
4. Atualizar estado e interface

Persistência de Extras:
Perguntas extras são tratadas igualmente às padrão no estado, mas marcadas com flag de tipo "extra" para diferenciação no relatório final.

### Validação de Formulário

Regras de Validação:
O sistema deve garantir que os seguintes critérios sejam atendidos antes de permitir finalização:

Campo Cliente: Deve conter texto não vazio, mínimo 2 caracteres, máximo 100.

Campo Projeto: Deve conter texto não vazio, mínimo 2 caracteres, máximo 100.

Campo Descrição: Opcional, mas se preenchido, máximo de 2000 caracteres.

Data de Início: Deve ser data válida, não anterior ao dia atual (com margem de tolerância configurável).

Data de Entrega: Deve ser data válida, obrigatoriamente posterior à data de início. O sistema deve calcular e alertar se o prazo for menor que 7 dias ou maior que 365 dias.

Respostas Mínimas: Pelo menos 3 das 10 perguntas padrão devem ter sido respondidas (checkbox marcado ou texto preenchido).

Sanitização:
Todos os campos de texto livre devem passar por processo de sanitização:
- Remoção de tags HTML (prevenção de XSS)
- Escape de caracteres especiais
- Truncamento para limites máximos
- Normalização de espaços em branco excessivos

---

## Relatório e Exportação

### Estrutura do Relatório

O documento gerado segue layout padronizado com as seguintes seções:

Cabeçalho:
- Título fixo: RELATÓRIO DE ESCOPO - FALARDEV
- Logo do projeto (quando disponível)
- Metadados: nome do projeto, cliente, categoria, data de geração

Seção Cronograma:
- Data de início formatada (DD/MM/AAAA)
- Data de entrega formatada (DD/MM/AAAA)
- Duração calculada em dias corridos e dias úteis

Seção Contexto:
- Bloco de texto com descrição completa do escopo
- Preservação de quebras de linha
- Largura máxima para legibilidade

Seção Requisitos:
- Subseção Perguntas Padrão (enumeradas 1-10)
- Cada item exibe: texto da pergunta, status (✓ confirmado / ○ não confirmado), anotações se existirem
- Subseção Perguntas Extras (enumeradas como Extra 1, Extra 2...)
- Mesmo formato de exibição das padrão

Seção Assinaturas:
- Bloco Abertura com dois campos (cliente e desenvolvedor)
- Bloco Entrega com dois campos (cliente e desenvolvedor)
- Cada campo contém: linha para assinatura manual, espaço para data

Rodapé:
- Texto: "Gerado por FalarDev - ferramenta de briefing técnico"
- URL do projeto

### Serviços de Exportação

Geração de Texto:
O sistema deve converter o estado atual do briefing em string formatada. O processo envolve:
- Concatenação de todas as seções em ordem definida
- Formatação ASCII com linhas de separação
- Inserção de emojis indicadores para melhor legibilidade
- Normalização de quebras de linha

Download de Documento Word (.docx):
O sistema deve utilizar a biblioteca docx.js (carregada via CDN) para gerar documento Word profissional. O processo envolve:
- Criar documento com título centralizado "Relatório de Escopo - Projeto FalaDev"
- Inserir tabela formatada com colunas: #, Pergunta, Status, Anotações
- Adicionar seção de contexto do projeto com formatação de título
- Incluir cronograma com datas de início e entrega
- Adicionar 4 campos de assinatura (Cliente/Dev - Abertura/Entrega)
- Gerar arquivo com MIME type application/vnd.openxmlformats-officedocument.wordprocessingml.document
- Nome do arquivo: relatorio-escopo-{nome-do-projeto}.docx
- Disparar download via elemento âncora temporário
- Implementar tratamento de erro com feedback visual

Cópia para Clipboard:
O sistema deve utilizar API moderna navigator.clipboard quando disponível. Deve implementar fallback silencioso para navegadores antigos (execCommand). Deve retornar Promise resolvida em sucesso ou rejeitada em falha. Deve disparar feedback visual (toast) confirmando ação.

---

## Linhagem Spark (Design System)

### Fundamentos

O sistema visual do FalarDev segue design system proprietário chamado Spark, baseado em:

Paleta de Cores:
- Primária: Gradiente roxo-violeta (#667eea → #764ba2)
- Secundária: Rosa de destaque (#f093fb)
- Funcionais: Verde sucesso, laranja alerta, vermelho erro, azul informação
- Neutros: Escala de cinza do preto ao branco puro

Tipografia:
- Família: Inter (sans-serif moderna)
- Hierarquia: 7 tamanhos de texto (de 12px a 36px)
- Pesos: Regular (400), Medium (500), Semibold (600), Bold (700)
- Altura de linha: 1.25 para títulos, 1.5 para corpo, 1.625 para leitura longa

Espaçamento:
- Base: Múltiplos de 4px (4, 8, 12, 16, 20, 24, 32, 40, 48)
- Border radius: 8px (pequeno), 12px (médio), 16px (grande), 24px (extra), 9999px (circular)

Sombras:
- Pequena: 0 2px 8px rgba(0,0,0,0.04)
- Média: 0 4px 20px rgba(0,0,0,0.08)
- Grande: 0 10px 40px rgba(0,0,0,0.12)

### Componentes Spark

Card:
- Variantes: Padrão (fundo branco), Glass (transparência com blur), Outlined (borda apenas)
- Padding configurável: nenhum, pequeno, médio, grande
- Sombras: nenhuma, pequena, média, grande
- Comportamento hover: Elevação suave (translateY -4px) com aumento de sombra

Button:
- Variantes: Primário (gradiente), Secundário (cinza), Outline (borda colorida), Ghost (transparente)
- Tamanhos: Pequeno, médio, grande
- Estados: Default, hover, active, disabled, loading
- Ícones: Suporte a ícones à esquerda e direita do texto

Input:
- Estados: Default, focus, error, disabled
- Ícone interno opcional (esquerda)
- Label flutuante ou fixo
- Mensagem de erro inline
- Indicador de força (para senhas)

Toast:
- Posicionamento: Topo-direita em desktop, base em mobile
- Duração padrão: 3 segundos
- Tipos: Sucesso (verde), Erro (vermelho), Aviso (laranja), Info (azul)
- Animação: Slide-in da direita, fade-out ao remover

---

## Deploy e Infraestrutura

### Docker Compose

A orquestração completa da aplicação utiliza três serviços:

Serviço Frontend:
- Base: Imagem Node 18 Alpine para build
- Stage de produção: Nginx Alpine servindo arquivos estáticos
- Porta exposta: 3000 mapeada para 80 interno
- Dependência: Aguarda backend estar saudável

Serviço Backend:
- Base: Node 18 Alpine
- Porta exposta: 5000
- Variáveis: NODE_ENV, MONGODB_URI, JWT_SECRET
- Dependência: Aguarda MongoDB
- Healthcheck: Endpoint /health verificado a cada 30s

Serviço MongoDB:
- Base: Imagem oficial MongoDB 6
- Porta exposta: 27017
- Volume persistente: mongo-data mapeado para /data/db
- Restart: always para alta disponibilidade

Rede:
- Driver bridge isolando comunicação entre containers
- DNS interno permitindo resolução por nome de serviço

### Variáveis de Ambiente

Backend:
- NODE_ENV: Ambiente de execução (development/production)
- PORT: Porta de escuta do servidor (padrão 5000)
- MONGODB_URI: String de conexão completa com banco
- JWT_SECRET: Chave secreta mínimo 32 caracteres para assinatura de tokens
- JWT_EXPIRE: Tempo de validade do token (padrão 7d)
- CORS_ORIGIN: URL do frontend permitida (para segurança)
- RATE_LIMIT_WINDOW_MS: Janela de tempo para limitação de requisições (15 min)
- RATE_LIMIT_MAX_REQUESTS: Máximo de requisições por janela (100)

Frontend:
- REACT_APP_API_URL: URL base do backend
- REACT_APP_VERSION: Versão da aplicação para display

---

## Apêndice: Glossário

| Termo | Definição |
|-------|-----------|
| Briefing | Documento estruturado de coleta de requisitos e escopo de projeto |
| Categoria | Trilha de especialidade disponível (Web, Mobile, UX) |
| Contexto | Conjunto de informações gerais do projeto incluindo cliente e descrição |
| Linhagem Spark | Sistema de design visual proprietário do FalarDev |
| Pergunta Padrão | Uma das 10 questões fixas pré-definidas por categoria |
| Pergunta Extra | Questão dinâmica adicionada pelo usuário durante entrevista |
| Resposta Mista | Formato combinando checkbox de confirmação com campo de texto para detalhes |
| Toast | Notificação flutuante temporária exibida na interface |
| Rascunho | Status inicial de um briefing ainda em edição |
| Finalizado | Status de um briefing concluído e validado |

---

Documentação Técnica FalarDev v1.0
Última atualização: Abril 2026
