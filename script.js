// FalarDev Briefing - Script Principal
// Ferramenta de coleta de briefing com checkbox + anotações + prazos + assinaturas

let dados = null;
let categoriaAtual = null;
let respostasColetadas = [];
let perguntasAdicionaisCount = 0;

// ============ DADOS DE FALLBACK (quando fetch falha) ============
const DADOS_FALLBACK = {
  "categorias": [
    {
      "id": "web",
      "nome": "Desenvolvimento Web",
      "descricao": "Sites, sistemas web e aplicações",
      "perguntas": [
        { "id": "p1", "pergunta": "Qual o nome do projeto e objetivo principal?" },
        { "id": "p2", "pergunta": "Público-alvo: quem usará o sistema/site?" },
        { "id": "p3", "pergunta": "Funcionalidades essenciais necessárias" },
        { "id": "p4", "pergunta": "Integrações com sistemas externos" },
        { "id": "p5", "pergunta": "Requisitos de design e identidade visual" },
        { "id": "p6", "pergunta": "Banco de dados e armazenamento" },
        { "id": "p7", "pergunta": "Níveis de acesso e permissões de usuários" },
        { "id": "p8", "pergunta": "Relatórios e funcionalidades administrativas" },
        { "id": "p9", "pergunta": "Requisitos de performance e segurança" },
        { "id": "p10", "pergunta": "Hospedagem, domínio e infraestrutura" }
      ]
    },
    {
      "id": "mobile",
      "nome": "Aplicativos Mobile",
      "descricao": "Apps nativos para iOS e Android",
      "perguntas": [
        { "id": "p1", "pergunta": "Nome do app e propósito principal" },
        { "id": "p2", "pergunta": "Plataformas: iOS, Android ou ambas?" },
        { "id": "p3", "pergunta": "Funcionalidades principais do app" },
        { "id": "p4", "pergunta": "Integração com APIs e serviços externos" },
        { "id": "p5", "pergunta": "Design: possui identidade visual ou wireframes?" },
        { "id": "p6", "pergunta": "Recursos do dispositivo: GPS, câmera, notificações?" },
        { "id": "p7", "pergunta": "Autenticação: login, biometria, redes sociais?" },
        { "id": "p8", "pergunta": "Funcionamento offline ou apenas online?" },
        { "id": "p9", "pergunta": "Publicação: quem publica na App Store/Play Store?" },
        { "id": "p10", "pergunta": "Manutenção futura e atualizações" }
      ]
    },
    {
      "id": "ux",
      "nome": "UX/UI Design",
      "descricao": "Design de interface e experiência do usuário",
      "perguntas": [
        { "id": "p1", "pergunta": "Nome do projeto e contexto de negócio" },
        { "id": "p2", "pergunta": "Usuários: personas e perfis principais" },
        { "id": "p3", "pergunta": "Problema principal que o design deve resolver" },
        { "id": "p4", "pergunta": "Existem fluxos ou jornadas já mapeadas?" },
        { "id": "p5", "pergunta": "Referências visuais e concorrentes analisados" },
        { "id": "p6", "pergunta": "Entregáveis esperados: wireframes, protótipos, design system?" },
        { "id": "p7", "pergunta": "Testes com usuários: planeja fazer pesquisa de UX?" },
        { "id": "p8", "pergunta": "Tecnologia de implementação já definida?" },
        { "id": "p9", "pergunta": "Restrições: acessibilidade, guidelines específicas?" },
        { "id": "p10", "pergunta": "Marca e identidade visual: possui ou precisa criar?" }
      ]
    }
  ]
};

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    console.log('[FalarDev Briefing] Inicializando...');
    carregarDados();
    configurarEventos();
});

// Carrega dados.json (ou usa fallback)
async function carregarDados() {
    const container = document.getElementById('lista-categorias');

    console.log('[FalarDev] Tentando carregar dados.json...');

    try {
        const response = await fetch('dados.json');
        if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);

        dados = await response.json();
        console.log('[FalarDev] ✅ Dados carregados do JSON:', dados.categorias?.length || 0, 'categorias');
        renderizarCategorias();

    } catch (error) {
        console.warn('[FalarDev] ⚠️ Fetch falhou, usando fallback:', error.message);
        
        // Usa dados de fallback
        dados = DADOS_FALLBACK;
        console.log('[FalarDev] ✅ Dados carregados do FALLBACK:', dados.categorias.length, 'categorias');
        
        renderizarCategorias();
    }
}

// Renderiza cards de categorias
function renderizarCategorias() {
    const container = document.getElementById('lista-categorias');

    if (!dados || !dados.categorias || dados.categorias.length === 0) {
        container.innerHTML = '<p class="error">Nenhuma categoria encontrada.</p>';
        return;
    }

    container.innerHTML = dados.categorias.map(cat => `
        <div class="especialidade-card" data-id="${cat.id}">
            <h3>${cat.nome}</h3>
            <p>${cat.descricao}</p>
        </div>
    `).join('');

    document.querySelectorAll('.especialidade-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-id');
            selecionarCategoria(id);
        });
    });
}

// Seleciona categoria e abre briefing
function selecionarCategoria(id) {
    categoriaAtual = dados.categorias.find(c => c.id === id);

    if (!categoriaAtual) {
        console.error('Categoria não encontrada:', id);
        return;
    }

    document.getElementById('secao-categorias').classList.add('hidden');
    document.getElementById('secao-briefing').classList.remove('hidden');
    document.getElementById('secao-relatorio').classList.add('hidden');

    document.getElementById('titulo-categoria').textContent = categoriaAtual.nome;
    document.getElementById('descricao-categoria').textContent = categoriaAtual.descricao;

    renderizarPerguntas();
    
    // Reset de perguntas adicionais
    perguntasAdicionaisCount = 0;
    document.getElementById('perguntas-adicionais').innerHTML = '';
}

// Renderiza as 10 perguntas com checkbox + campo de anotações
function renderizarPerguntas() {
    const container = document.getElementById('container-perguntas');

    if (!categoriaAtual.perguntas || categoriaAtual.perguntas.length === 0) {
        container.innerHTML = '<p class="error">Nenhuma pergunta configurada.</p>';
        return;
    }

    container.innerHTML = categoriaAtual.perguntas.map((pergunta, index) => {
        const perguntaId = `perg-${pergunta.id}`;
        
        return `
            <div class="pergunta-briefing" data-pergunta-id="${pergunta.id}">
                <p class="pergunta-numero">${index + 1}. ${pergunta.pergunta}</p>
                
                <label class="checkbox-briefing">
                    <input type="checkbox" id="${perguntaId}-check" name="${perguntaId}-check">
                    <span class="checkmark-briefing"></span>
                    <span class="checkbox-label-texto">Item confirmado/abordado</span>
                </label>
                
                <textarea 
                    id="${perguntaId}-anotacao" 
                    name="${perguntaId}-anotacao" 
                    class="campo-anotacao" 
                    placeholder="Anotações do técnico sobre este item..."
                    rows="2"
                ></textarea>
            </div>
        `;
    }).join('');
}

// Adiciona pergunta dinamicamente
function adicionarPergunta() {
    perguntasAdicionaisCount++;
    const container = document.getElementById('perguntas-adicionais');
    const perguntaId = `extra-${perguntasAdicionaisCount}`;
    
    const div = document.createElement('div');
    div.className = 'pergunta-briefing pergunta-extra';
    div.setAttribute('data-pergunta-id', perguntaId);
    div.innerHTML = `
        <div class="extra-header">
            <p class="pergunta-numero">Extra ${perguntasAdicionaisCount}</p>
            <button type="button" class="btn-remover-extra" onclick="removerPerguntaExtra(this)">✕</button>
        </div>
        <input type="text" id="${perguntaId}-titulo" class="campo-input" placeholder="Digite a pergunta..." required>
        <label class="checkbox-briefing">
            <input type="checkbox" id="${perguntaId}-check" name="${perguntaId}-check">
            <span class="checkmark-briefing"></span>
            <span class="checkbox-label-texto">Item confirmado/abordado</span>
        </label>
        <textarea 
            id="${perguntaId}-anotacao" 
            name="${perguntaId}-anotacao" 
            class="campo-anotacao" 
            placeholder="Anotações do técnico..."
            rows="2"
        ></textarea>
    `;
    
    container.appendChild(div);
}

// Remove pergunta extra
function removerPerguntaExtra(btn) {
    const perguntaDiv = btn.closest('.pergunta-extra');
    perguntaDiv.remove();
}

// Coleta dados e gera relatório
function gerarRelatorio(event) {
    event.preventDefault();

    if (!categoriaAtual) return;

    // Coleta contexto
    const nomeCliente = document.getElementById('nome-cliente').value.trim();
    const nomeProjeto = document.getElementById('nome-projeto-input').value.trim();
    const contextoGeral = document.getElementById('contexto-geral').value.trim();
    const dataInicio = document.getElementById('data-inicio').value;
    const dataEntrega = document.getElementById('data-entrega').value;

    // Coleta respostas das 10 perguntas padrão
    respostasColetadas = [];
    
    categoriaAtual.perguntas.forEach((pergunta, index) => {
        const perguntaId = `perg-${pergunta.id}`;
        const checkbox = document.getElementById(`${perguntaId}-check`);
        const anotacao = document.getElementById(`${perguntaId}-anotacao`).value.trim();
        
        if (checkbox.checked || anotacao) {
            respostasColetadas.push({
                numero: index + 1,
                pergunta: pergunta.pergunta,
                marcado: checkbox.checked,
                anotacao: anotacao || null
            });
        }
    });

    // Coleta perguntas extras
    const extras = document.querySelectorAll('.pergunta-extra');
    extras.forEach((extra, index) => {
        const extraId = extra.getAttribute('data-pergunta-id');
        const titulo = document.getElementById(`${extraId}-titulo`).value.trim();
        const checkbox = document.getElementById(`${extraId}-check`);
        const anotacao = document.getElementById(`${extraId}-anotacao`).value.trim();
        
        if (titulo && (checkbox.checked || anotacao)) {
            respostasColetadas.push({
                numero: `Extra ${index + 1}`,
                pergunta: titulo,
                marcado: checkbox.checked,
                anotacao: anotacao || null
            });
        }
    });

    mostrarRelatorio(nomeCliente, nomeProjeto, contextoGeral, dataInicio, dataEntrega);
}

// Mostra relatório final
function mostrarRelatorio(cliente, projeto, contexto, inicio, entrega) {
    document.getElementById('secao-briefing').classList.add('hidden');
    document.getElementById('secao-relatorio').classList.remove('hidden');

    // Preenche cabeçalho
    document.getElementById('rel-projeto').textContent = projeto || 'Não especificado';
    document.getElementById('rel-cliente').textContent = cliente || 'Não especificado';
    document.getElementById('rel-categoria').textContent = categoriaAtual.nome;
    document.getElementById('rel-data').textContent = new Date().toLocaleDateString('pt-BR');
    document.getElementById('rel-inicio').textContent = inicio ? formatarData(inicio) : 'A definir';
    document.getElementById('rel-entrega').textContent = entrega ? formatarData(entrega) : 'A definir';

    // Contexto
    document.getElementById('rel-contexto').textContent = contexto || 'Nenhum contexto fornecido.';

    // Respostas
    const containerRespostas = document.getElementById('rel-respostas');
    
    if (respostasColetadas.length === 0) {
        containerRespostas.innerHTML = '<p class="aviso">Nenhuma resposta registrada.</p>';
        return;
    }

    containerRespostas.innerHTML = respostasColetadas.map(resp => `
        <div class="rel-resposta-item">
            <div class="rel-resposta-header">
                <span class="rel-numero">${resp.numero}</span>
                <span class="rel-marcado ${resp.marcado ? 'marcado-sim' : 'marcado-nao'}">
                    ${resp.marcado ? '✓ Confirmado' : '○ Não confirmado'}
                </span>
            </div>
            <p class="rel-pergunta">${escapeHtml(resp.pergunta)}</p>
            ${resp.anotacao ? `<p class="rel-anotacao"><strong>Anotação:</strong> ${escapeHtml(resp.anotacao)}</p>` : ''}
        </div>
    `).join('');
}

// Formata data para exibição
function formatarData(dataString) {
    if (!dataString) return '-';
    const [ano, mes, dia] = dataString.split('-');
    return `${dia}/${mes}/${ano}`;
}

// Gera texto do relatório para cópia/download
function gerarTextoRelatorio() {
    const cliente = document.getElementById('rel-cliente').textContent;
    const projeto = document.getElementById('rel-projeto').textContent;
    const categoria = document.getElementById('rel-categoria').textContent;
    const data = document.getElementById('rel-data').textContent;
    const inicio = document.getElementById('rel-inicio').textContent;
    const entrega = document.getElementById('rel-entrega').textContent;
    const contexto = document.getElementById('rel-contexto').textContent;

    let texto = `RELATÓRIO DE BRIEFING - FALARDEV\n`;
    texto += `========================================\n\n`;
    texto += `PROJETO: ${projeto}\n`;
    texto += `CLIENTE: ${cliente}\n`;
    texto += `CATEGORIA: ${categoria}\n`;
    texto += `DATA DO BRIEFING: ${data}\n\n`;
    texto += `PRAZOS:\n`;
    texto += `  Início: ${inicio}\n`;
    texto += `  Entrega: ${entrega}\n\n`;
    texto += `========================================\n\n`;
    texto += `CONTEXTO DO PROJETO:\n`;
    texto += `${contexto}\n\n`;
    texto += `========================================\n\n`;
    texto += `RESPOSTAS DO BRIEFING:\n\n`;

    respostasColetadas.forEach(resp => {
        texto += `${resp.numero}. ${resp.pergunta}\n`;
        texto += `   Status: ${resp.marcado ? '✓ Confirmado' : '○ Não confirmado'}\n`;
        if (resp.anotacao) {
            texto += `   Anotação: ${resp.anotacao}\n`;
        }
        texto += `\n`;
    });

    texto += `========================================\n\n`;
    texto += `ASSINATURAS E APROVAÇÃO:\n\n`;
    texto += `Cliente - Início:\n`;
    texto += `Assinatura: _________________________ Data: ____/____/________\n\n`;
    texto += `Desenvolvedor - Início:\n`;
    texto += `Assinatura: _________________________ Data: ____/____/________\n\n`;
    texto += `Cliente - Entrega:\n`;
    texto += `Assinatura: _________________________ Data: ____/____/________\n\n`;
    texto += `Desenvolvedor - Entrega:\n`;
    texto += `Assinatura: _________________________ Data: ____/____/________\n\n`;
    texto += `========================================\n`;
    texto += `Gerado por FalarDev Briefing\n`;

    return texto;
}

// Copiar relatório
function copiarRelatorio() {
    const texto = gerarTextoRelatorio();
    navigator.clipboard.writeText(texto).then(() => {
        showToast('Relatório copiado para a área de transferência!', 'success');
    }).catch(err => {
        console.error('Erro ao copiar:', err);
        showToast('Erro ao copiar. Tente fazer o download.', 'error');
    });
}

// Download do relatório em formato Word (.docx)
async function downloadRelatorio() {
    const { Document, Packer, Paragraph, TextRun, Table, TableCell, TableRow, WidthType, AlignmentType, HeadingLevel, BorderStyle } = docx;

    const cliente = document.getElementById('rel-cliente').textContent;
    const projeto = document.getElementById('rel-projeto').textContent;
    const categoria = document.getElementById('rel-categoria').textContent;
    const data = document.getElementById('rel-data').textContent;
    const inicio = document.getElementById('rel-inicio').textContent;
    const entrega = document.getElementById('rel-entrega').textContent;
    const contexto = document.getElementById('rel-contexto').textContent;

    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                // Cabeçalho profissional
                new Paragraph({
                    text: 'Relatório de Escopo - Projeto FalaDev',
                    heading: HeadingLevel.TITLE,
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 400 }
                }),

                // Informações do projeto
                new Paragraph({
                    children: [
                        new TextRun({ text: 'PROJETO: ', bold: true }),
                        new TextRun({ text: projeto })
                    ],
                    spacing: { after: 100 }
                }),
                new Paragraph({
                    children: [
                        new TextRun({ text: 'CLIENTE: ', bold: true }),
                        new TextRun({ text: cliente })
                    ],
                    spacing: { after: 100 }
                }),
                new Paragraph({
                    children: [
                        new TextRun({ text: 'CATEGORIA: ', bold: true }),
                        new TextRun({ text: categoria })
                    ],
                    spacing: { after: 100 }
                }),
                new Paragraph({
                    children: [
                        new TextRun({ text: 'DATA DO BRIEFING: ', bold: true }),
                        new TextRun({ text: data })
                    ],
                    spacing: { after: 200 }
                }),

                // Prazos
                new Paragraph({
                    text: 'CRONOGRAMA',
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 200, after: 200 }
                }),
                new Paragraph({
                    children: [
                        new TextRun({ text: 'Data de Início: ', bold: true }),
                        new TextRun({ text: inicio })
                    ],
                    spacing: { after: 100 }
                }),
                new Paragraph({
                    children: [
                        new TextRun({ text: 'Data de Entrega: ', bold: true }),
                        new TextRun({ text: entrega })
                    ],
                    spacing: { after: 200 }
                }),

                // Contexto
                new Paragraph({
                    text: 'CONTEXTO DO PROJETO',
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 200, after: 200 }
                }),
                new Paragraph({
                    text: contexto,
                    spacing: { after: 300 }
                }),

                // Tabela de respostas
                new Paragraph({
                    text: 'RESPOSTAS DO BRIEFING',
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 300, after: 200 }
                }),

                // Criar linhas da tabela
                new Table({
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    rows: [
                        // Cabeçalho da tabela
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph({ text: '#', bold: true })],
                                    width: { size: 10, type: WidthType.PERCENTAGE }
                                }),
                                new TableCell({
                                    children: [new Paragraph({ text: 'Pergunta', bold: true })],
                                    width: { size: 40, type: WidthType.PERCENTAGE }
                                }),
                                new TableCell({
                                    children: [new Paragraph({ text: 'Status', bold: true })],
                                    width: { size: 15, type: WidthType.PERCENTAGE }
                                }),
                                new TableCell({
                                    children: [new Paragraph({ text: 'Anotações', bold: true })],
                                    width: { size: 35, type: WidthType.PERCENTAGE }
                                })
                            ]
                        }),
                        // Linhas de dados
                        ...respostasColetadas.map(resp => new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph(String(resp.numero))]
                                }),
                                new TableCell({
                                    children: [new Paragraph(resp.pergunta)]
                                }),
                                new TableCell({
                                    children: [new Paragraph(resp.marcado ? '✓ Confirmado' : '○ Não confirmado')]
                                }),
                                new TableCell({
                                    children: [new Paragraph(resp.anotacao || '-')]
                                })
                            ]
                        }))
                    ]
                }),

                // Seção de Assinaturas
                new Paragraph({
                    text: 'ASSINATURAS E APROVAÇÃO',
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 400, after: 300 }
                }),

                // Assinatura 1: Cliente - Abertura
                new Paragraph({
                    children: [
                        new TextRun({ text: 'Cliente - Abertura', bold: true })
                    ],
                    spacing: { before: 200, after: 100 }
                }),
                new Paragraph({
                    text: 'Assinatura: __________________________________________',
                    spacing: { after: 50 }
                }),
                new Paragraph({
                    text: 'Data: ____ / ____ / __________',
                    spacing: { after: 200 }
                }),

                // Assinatura 2: Dev - Abertura
                new Paragraph({
                    children: [
                        new TextRun({ text: 'Desenvolvedor - Abertura', bold: true })
                    ],
                    spacing: { before: 100, after: 100 }
                }),
                new Paragraph({
                    text: 'Assinatura: __________________________________________',
                    spacing: { after: 50 }
                }),
                new Paragraph({
                    text: 'Data: ____ / ____ / __________',
                    spacing: { after: 200 }
                }),

                // Assinatura 3: Cliente - Entrega
                new Paragraph({
                    children: [
                        new TextRun({ text: 'Cliente - Entrega', bold: true })
                    ],
                    spacing: { before: 100, after: 100 }
                }),
                new Paragraph({
                    text: 'Assinatura: __________________________________________',
                    spacing: { after: 50 }
                }),
                new Paragraph({
                    text: 'Data: ____ / ____ / __________',
                    spacing: { after: 200 }
                }),

                // Assinatura 4: Dev - Entrega
                new Paragraph({
                    children: [
                        new TextRun({ text: 'Desenvolvedor - Entrega', bold: true })
                    ],
                    spacing: { before: 100, after: 100 }
                }),
                new Paragraph({
                    text: 'Assinatura: __________________________________________',
                    spacing: { after: 50 }
                }),
                new Paragraph({
                    text: 'Data: ____ / ____ / __________',
                    spacing: { after: 200 }
                }),

                // Rodapé
                new Paragraph({
                    text: '_________________________________________________________________',
                    alignment: AlignmentType.CENTER,
                    spacing: { before: 300 }
                }),
                new Paragraph({
                    text: 'Gerado por FalarDev - Ferramenta de Briefing Técnico',
                    alignment: AlignmentType.CENTER,
                    italics: true,
                    spacing: { before: 100 }
                })
            ]
        }]
    });

    try {
        const blob = await Packer.toBlob(doc);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');

        const nomeArquivo = `relatorio-escopo-${projeto.replace(/\s+/g, '-').toLowerCase()}.docx`;

        a.href = url;
        a.download = nomeArquivo;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showToast('Relatório Word baixado com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao gerar documento:', error);
        showToast('Erro ao gerar documento Word. Tente novamente.', 'error');
    }
}

// Sistema de Notificações Toast
function showToast(message, type = 'info', duration = 3000) {
    // Cria container se não existir
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    // Ícones por tipo
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ'
    };
    
    // Cria toast
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Remove após animação
    setTimeout(() => {
        toast.remove();
    }, duration);
}

// Escape HTML
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Volta para categorias
function voltarParaCategorias() {
    document.getElementById('secao-categorias').classList.remove('hidden');
    document.getElementById('secao-briefing').classList.add('hidden');
    document.getElementById('secao-relatorio').classList.add('hidden');
    categoriaAtual = null;
    respostasColetadas = [];
    perguntasAdicionaisCount = 0;
}

// Reinicia tudo
function reiniciar() {
    document.getElementById('form-briefing').reset();
    document.getElementById('perguntas-adicionais').innerHTML = '';
    voltarParaCategorias();
}

// Configura eventos
function configurarEventos() {
    document.getElementById('form-briefing').addEventListener('submit', gerarRelatorio);
    document.getElementById('btn-voltar').addEventListener('click', voltarParaCategorias);
    document.getElementById('btn-reiniciar').addEventListener('click', reiniciar);
    document.getElementById('btn-copiar').addEventListener('click', copiarRelatorio);
    document.getElementById('btn-download').addEventListener('click', downloadRelatorio);
    document.getElementById('btn-add-pergunta').addEventListener('click', adicionarPergunta);
}
