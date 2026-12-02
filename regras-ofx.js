/*
 * REGRAS DE IDENTIFICAÇÃO DO EXTRATO (OFX)
 * ----------------------------------------
 * Edite este arquivo direto no GitHub para ensinar o programa a reconhecer
 * novos lançamentos. Cada regra tem:
 *   tipo      -> 'Contribuição' (entradas) ou 'Despesa' (saídas)
 *   contem    -> lista de trechos procurados no histórico do banco
 *                (maiúsculas/minúsculas e acentos não importam)
 *   categoria -> nome da categoria que será preenchida
 * A primeira regra que combinar é a que vale. O que não combinar com nenhuma
 * regra fica com a categoria EM BRANCO para você preencher.
 *
 * Também dá para salvar regras pela própria tela (botão "lembrar"); essas
 * ficam guardadas no navegador e podem ser exportadas.
 */

window.CATEGORIAS = {
  'Contribuição': [
    'Dízimos e ofertas',
    'Ofertas - cartão (Stone)',
    'Doações de empresas',
    'Eventos e cantina',
    'Missões',
    'Devolução/estorno',
    'Transferência entre contas',
    'Outras entradas',
  ],
  'Despesa': [
    'Repasse de despesas - pastores',
    'Sustento pastoral (prebenda)',
    'Aluguel e imóvel',
    'Energia elétrica',
    'Água e esgoto',
    'Internet e telefone',
    'Segurança/monitoramento',
    'Impostos e taxas',
    'Seguros',
    'Tarifas bancárias',
    'Manutenção e reformas',
    'Material e compras',
    'Ação social',
    'Missões',
    'Eventos',
    'Financiamentos e consórcios',
    'Transferência entre contas',
    'Outras despesas',
  ],
};

window.REGRAS = [
  // ---------- CONTRIBUIÇÕES (entradas) ----------
  { tipo: 'Contribuição', contem: ['STONE'], categoria: 'Ofertas - cartão (Stone)' },
  { tipo: 'Contribuição', contem: ['DEVOLUCAO PIX'], categoria: 'Devolução/estorno' },
  // PIX recebido de pessoa física (CPF ou MEI) = dízimo/oferta. De empresa (CNPJ) fica em branco.
  { tipo: 'Contribuição', contem: ['RECEBIMENTO'], documento: 'CPF', categoria: 'Dízimos e ofertas' },

  // ---------- DESPESAS (saídas) ----------
  // Pastores: a maior parte é repasse de despesas. Se for prebenda, troque na tela.
  { tipo: 'Despesa', contem: ['HEDER MENDES VIANA', 'VIVIANE CORDEIRO MERIGUE VIANA'], categoria: 'Repasse de despesas - pastores' },
  { tipo: 'Despesa', contem: ['COPEL'], categoria: 'Energia elétrica' },
  { tipo: 'Despesa', contem: ['PARANAGUA SANEAMENTO', 'AGUASPARA'], categoria: 'Água e esgoto' },
  { tipo: 'Despesa', contem: ['LIGGA', 'CLARO'], categoria: 'Internet e telefone' },
  { tipo: 'Despesa', contem: ['SISTEMAS DE SEGURANCA'], categoria: 'Segurança/monitoramento' },
  { tipo: 'Despesa', contem: ['PREFEITURA', 'RECEITA FEDERAL'], categoria: 'Impostos e taxas' },
  { tipo: 'Despesa', contem: ['CLUBE DE SEGUROS'], categoria: 'Seguros' },
  { tipo: 'Despesa', contem: ['CESTA DE RELACIONAMENTO', 'TARIFA'], categoria: 'Tarifas bancárias' },
];
