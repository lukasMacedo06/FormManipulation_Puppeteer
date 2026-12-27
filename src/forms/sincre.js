module.exports = {
    url: 'https://servicos.dpf.gov.br/sincreWeb/',
    fields: [
        { type: 'text', selector: '#nomeAtual', key: 'nome' },
        { type: 'text', selector: '#nomeAnterior', key: 'nome' },
        { type: 'select', selector: '#ufLocalOrgao', key: 'estado' },
        // As opções de #orgao só carregam depois que a UF é escolhida
        { type: 'select', selector: '#orgao', key: 'orgao' },
        { type: 'text', selector: '#nomePai', key: 'nomePai' },
        { type: 'checkbox', selector: '#mae_nao_declarado', key: 'maeNaoDeclarada' },
    ],
};
