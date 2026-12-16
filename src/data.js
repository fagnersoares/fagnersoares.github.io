import { PLAY_MENTE_AFIADA, PLAY_CAIXAZERO } from './config.js'

export const servicos = [
  {
    icone: 'chat',
    titulo: 'Atendimento automático no WhatsApp',
    problema: 'Clientes mandando a mesma pergunta o dia todo e esperando resposta?',
    solucao:
      'Seu WhatsApp responde na hora, até fora do horário: mostra preços, horários, cardápio ou catálogo, anota pedidos e chama você só quando precisa.',
  },
  {
    icone: 'rotina',
    titulo: 'Automação de rotinas',
    problema: 'Perde horas copiando dados de planilha e montando relatório na mão?',
    solucao:
      'As tarefas repetitivas passam a acontecer sozinhas: planilhas atualizadas, relatórios prontos no seu e-mail e avisos para você e para a equipe na hora certa.',
  },
  {
    icone: 'sistema',
    titulo: 'Sistemas web sob medida',
    problema: 'Controla clientes, vendas ou estoque em caderno e planilhas soltas?',
    solucao:
      'Um sistema simples, do jeito que sua empresa funciona, para acessar do computador ou do celular, com tudo organizado em um só lugar.',
  },
]

export const projetos = [
  {
    nome: 'Mente Afiada',
    tipo: 'App Android · Google Play',
    descricao:
      'App de estudos com questões geradas por inteligência artificial, gamificação e treino de inglês.',
    stack: ['Flutter', 'Firebase', 'IA Gemini'],
    imagem: '/img/mente-afiada.webp',
    link: PLAY_MENTE_AFIADA,
    linkTexto: 'Ver na Google Play',
  },
  {
    nome: 'CaixaZero',
    tipo: 'App Android · Google Play',
    descricao:
      'Assistente de compras: bipe o código de barras, informe o preço e veja o total do carrinho antes de chegar ao caixa.',
    stack: ['Flutter', 'Dart'],
    imagem: '/img/caixazero.webp',
    link: PLAY_CAIXAZERO,
    linkTexto: 'Ver na Google Play',
  },
  {
    nome: 'Pedidos pelo WhatsApp',
    tipo: 'Exemplo de automação',
    descricao:
      'O cliente manda mensagem, recebe o cardápio, faz o pedido e ele cai direto numa planilha, com aviso para a cozinha.',
    stack: ['N8N', 'WhatsApp', 'Google Planilhas'],
    imagem: '/img/n8n-fluxo.svg',
    link: '',
    linkTexto: '',
  },
]

export const passos = [
  { titulo: 'Conversa sem compromisso', texto: 'Você me conta como funciona seu dia a dia e onde está perdendo tempo.' },
  { titulo: 'Proposta', texto: 'Mostro o que dá para automatizar, o prazo e como vai ficar, de forma clara.' },
  { titulo: 'Implantação', texto: 'Coloco tudo para funcionar e te ensino a usar, sem complicação.' },
  { titulo: 'Suporte', texto: 'Acompanho depois da entrega e ajusto o que for preciso.' },
]
