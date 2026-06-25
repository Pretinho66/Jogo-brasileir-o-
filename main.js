// BANCO DE DADOS - JOGADORES REAIS DO BRASILEIRÃO
const JOGADORES = [
    { nome: 'Cássio', posicao: 'Goleiro', clube: 'Corinthians', nota: 85 },
    { nome: 'Weverton', posicao: 'Goleiro', clube: 'Palmeiras', nota: 84 },
    { nome: 'Fábio', posicao: 'Goleiro', clube: 'Fluminense', nota: 83 },
    { nome: 'Tadeu', posicao: 'Goleiro', clube: 'Goiás', nota: 80 },
    { nome: 'Bento', posicao: 'Goleiro', clube: 'Athletico-PR', nota: 82 },
    { nome: 'Rogério Ceni', posicao: 'Goleiro', clube: 'São Paulo', nota: 88 },
    { nome: 'Gustavo Gómez', posicao: 'Zagueiro', clube: 'Palmeiras', nota: 85 },
    { nome: 'David Luiz', posicao: 'Zagueiro', clube: 'Flamengo', nota: 82 },
    { nome: 'Léo Ortiz', posicao: 'Zagueiro', clube: 'Flamengo', nota: 81 },
    { nome: 'Murilo', posicao: 'Zagueiro', clube: 'Palmeiras', nota: 83 },
    { nome: 'Rodrigo Caio', posicao: 'Zagueiro', clube: 'Flamengo', nota: 80 },
    { nome: 'Thiago Silva', posicao: 'Zagueiro', clube: 'Fluminense', nota: 87 },
    { nome: 'Lucas Veríssimo', posicao: 'Zagueiro', clube: 'Corinthians', nota: 79 },
    { nome: 'Robert Arboleda', posicao: 'Zagueiro', clube: 'São Paulo', nota: 80 },
    { nome: 'Caio Paulista', posicao: 'Lateral', clube: 'Palmeiras', nota: 78 },
    { nome: 'Fagner', posicao: 'Lateral', clube: 'Corinthians', nota: 80 },
    { nome: 'Marcelo', posicao: 'Lateral', clube: 'Fluminense', nota: 84 },
    { nome: 'Rafinha', posicao: 'Lateral', clube: 'São Paulo', nota: 79 },
    { nome: 'Ayrton Lucas', posicao: 'Lateral', clube: 'Flamengo', nota: 82 },
    { nome: 'Welington', posicao: 'Lateral', clube: 'São Paulo', nota: 76 },
    { nome: 'Mayke', posicao: 'Lateral', clube: 'Palmeiras', nota: 77 },
    { nome: 'Arrascaeta', posicao: 'Meia', clube: 'Flamengo', nota: 88 },
    { nome: 'Gerson', posicao: 'Meia', clube: 'Flamengo', nota: 85 },
    { nome: 'Raphael Veiga', posicao: 'Meia', clube: 'Palmeiras', nota: 86 },
    { nome: 'Lucas Paquetá', posicao: 'Meia', clube: 'São Paulo', nota: 84 },
    { nome: 'Paulinho', posicao: 'Meia', clube: 'Corinthians', nota: 83 },
    { nome: 'Renato Augusto', posicao: 'Meia', clube: 'Corinthians', nota: 82 },
    { nome: 'Alan Franco', posicao: 'Meia', clube: 'São Paulo', nota: 78 },
    { nome: 'Edenílson', posicao: 'Meia', clube: 'Internacional', nota: 80 },
    { nome: 'Patrick de Paula', posicao: 'Meia', clube: 'Palmeiras', nota: 76 },
    { nome: 'Jorge', posicao: 'Meia', clube: 'Santos', nota: 75 },
    { nome: 'Gabriel Barbosa', posicao: 'Atacante', clube: 'Flamengo', nota: 87 },
    { nome: 'Bruno Henrique', posicao: 'Atacante', clube: 'Flamengo', nota: 84 },
    { nome: 'Dudu', posicao: 'Atacante', clube: 'Palmeiras', nota: 85 },
    { nome: 'Calleri', posicao: 'Atacante', clube: 'São Paulo', nota: 83 },
    { nome: 'Hulk', posicao: 'Atacante', clube: 'Atlético-MG', nota: 86 },
    { nome: 'Yuri Alberto', posicao: 'Atacante', clube: 'Corinthians', nota: 79 },
    { nome: 'Pedro', posicao: 'Atacante', clube: 'Flamengo', nota: 82 },
    { nome: 'Luciano', posicao: 'Atacante', clube: 'São Paulo', nota: 80 },
    { nome: 'Everton Cebolinha', posicao: 'Atacante', clube: 'Flamengo', nota: 81 },
    { nome: 'Marcos Leonardo', posicao: 'Atacante', clube: 'Santos', nota: 78 },
    { nome: 'Tiquinho Soares', posicao: 'Atacante', clube: 'Botafogo', nota: 80 },
    { nome: 'Vitor Roque', posicao: 'Atacante', clube: 'Athletico-PR', nota: 77 },
];

// ESTADO
const estado = {
    time: [],
    jogos: [],
    fase: 'draft',
    opcoesAtuais: [],
};

// FUNÇÕES
function sortearOpcoes() {
    const copia = [...JOGADORES];
    const sorteados = [];
    for (let i = 0; i < 3 && copia.length > 0; i++) {
        const idx = Math.floor(Math.random() * copia.length);
        sorteados.push(copia[idx]);
        copia.splice(idx, 1);
    }
    return sorteados;
}

function posicaoParaSigla(pos) {
    const mapa = { 'Goleiro': 'GOL', 'Zagueiro': 'ZAG', 'Lateral': 'LAT', 'Meia': 'MEI', 'Atacante': 'ATA' };
    return mapa[pos] || pos;
}

function posicaoAceita(pos) {
    const contagem = {};
    estado.time.forEach(j => { contagem[j.posicao] = (contagem[j.posicao] || 0) + 1; });
    const max = { 'Goleiro': 1, 'Zagueiro': 4, 'Lateral': 2, 'Meia': 4, 'Atacante': 2 };
    return (contagem[pos] || 0) < (max[pos] || 99);
}

function timeCompleto() {
    return estado.time.length === 11;
}

// RENDER
function renderizarTime() {
    const grid = document.getElementById('timeGrid');
    const posicoes = ['Goleiro', 'Zagueiro', 'Zagueiro', 'Lateral', 'Lateral', 'Meia', 'Meia', 'Meia', 'Meia', 'Atacante', 'Atacante'];
    let html = '';
    let idx = 0;
    for (const pos of posicoes) {
        const jog = estado.time[idx] || null;
        const classe = jog ? 'slot preenchido' : 'slot';
        const nome = jog ? jog.nome : '—';
        const clube = jog ? jog.clube : '';
        html += `
            <div class="${classe}">
                <span class="pos">${posicaoParaSigla(pos)}</span>
                <span class="nome">${nome}</span>
                <span class="time-clube">${clube}</span>
            </div>
        `;
        idx++;
    }
    grid.innerHTML = html;
    document.getElementById('contador').textContent = `📋 ${estado.time.length}/11`;
}

function renderizarOpcoes(opcoes) {
    const container = document.getElementById('opcoesContainer');
    if (!opcoes || opcoes.length === 0) {
        container.innerHTML = '';
        return;
    }
    let html = '';
    for (const jog of opcoes) {
        const disponivel = posicaoAceita(jog.posicao);
        html += `
            <button class="opcao-btn" data-nome="${jog.nome}" data-pos="${jog.posicao}" data-clube="${jog.clube}" data-nota="${jog.nota}" ${!disponivel ? 'disabled' : ''}>
                ${jog.nome}
                <span class="sub">${jog.posicao} • ${jog.clube} (${jog.nota})</span>
            </button>
        `;
    }
    container.innerHTML = html;

    container.querySelectorAll('.opcao-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            escolherJogador({
                nome: this.dataset.nome,
                posicao: this.dataset.pos,
                clube: this.dataset.clube,
                nota: parseInt(this.dataset.nota)
            });
        });
    });
}

function renderizarJogos() {
    const container = document.getElementById('jogosContainer');
    if (estado.jogos.length === 0) {
        container.innerHTML = '<div class="placeholder">Monte seu time e simule</div>';
        return;
    }
    let html = '';
    estado.jogos.forEach((j, i) => {
        const classe = j.resultado === 'V' ? 'vitoria' : (j.resultado === 'D' ? 'derrota' : 'empate');
        const emoji = j.resultado === 'V' ? '✅' : (j.resultado === 'D' ? '❌' : '⚖️');
        html += `
            <div class="jogo-item">
                <span>${emoji} Jogo ${i+1}: ${j.adversario}</span>
                <span class="gols">${j.golsTime} - ${j.golsAdv}</span>
                <span class="${classe}">${j.resultado === 'V' ? 'Vitória' : (j.resultado === 'D' ? 'Derrota' : 'Empate')}</span>
            </div>
        `;
    });
    if (estado.jogos.length === 7) {
        const vitorias = estado.jogos.filter(j => j.resultado === 'V').length;
        const titulo = vitorias === 7 ? '🏆 CAMPEÃO! 7 VITÓRIAS!' : `🏁 ${vitorias} vitórias em 7`;
        html += `<div class="resultado-final">${titulo}</div>`;
    }
    container.innerHTML = html;
}

// AÇÕES
function escolherJogador(jogador) {
    if (estado.fase === 'simulado' || timeCompleto()) return;
    if (!posicaoAceita(jogador.posicao)) {
        document.getElementById('mensagemAcao').textContent = `⚠️ ${jogador.posicao} lotada!`;
        return;
    }
    estado.time.push(jogador);
    estado.opcoesAtuais = [];
    renderizarTime();
    renderizarOpcoes([]);
    document.getElementById('mensagemAcao').textContent = `✅ ${jogador.nome} contratado!`;
    document.getElementById('dadoSorteado').textContent = '🎲 Rolar Dado';

    if (timeCompleto()) {
        document.getElementById('mensagemAcao').textContent = '🎉 Time completo! Simule agora.';
        document.getElementById('btnRolar').disabled = true;
    }
}

function rolarDado() {
    if (estado.fase === 'simulado' || timeCompleto()) return;
    const opcoes = sortearOpcoes();
    estado.opcoesAtuais = opcoes;
    const clubes = opcoes.map(j => j.clube).filter((v, i, a) => a.indexOf(v) === i).join(' / ');
    document.getElementById('dadoSorteado').textContent = `🎲 ${clubes || 'Brasileirão'}`;
    renderizarOpcoes(opcoes);
    document.getElementById('mensagemAcao').textContent = '👆 Escolha um jogador';
}

function simularCopa() {
    if (estado.time.length < 11) {
        alert('❌ Monte o time completo!');
        return;
    }
    if (estado.fase === 'simulado') {
        alert('⏳ Já simulou! Reinicie para jogar novamente.');
        return;
    }

    const clubesAdv = ['Fluminense', 'Athletico-PR', 'Grêmio', 'Internacional', 'Botafogo', 'Santos', 'Corinthians'];
    const mediaTime = estado.time.reduce((acc, j) => acc + j.nota, 0) / estado.time.length;

    estado.jogos = [];
    for (let i = 0; i < 7; i++) {
        const adv = clubesAdv[i % clubesAdv.length];
        const forcaAdv = 70 + Math.floor(Math.random() * 16);
        const vantagem = (mediaTime - forcaAdv) / 10 + (Math.random() * 0.6 - 0.3);
        let golsTime, golsAdv;
        if (vantagem > 0.3) {
            golsTime = 2 + Math.floor(Math.random() * 3);
            golsAdv = Math.floor(Math.random() * 2);
        } else if (vantagem < -0.3) {
            golsTime = Math.floor(Math.random() * 2);
            golsAdv = 2 + Math.floor(Math.random() * 3);
        } else {
            golsTime = 1 + Math.floor(Math.random() * 2);
            golsAdv = 1 + Math.floor(Math.random() * 2);
        }
        if (golsTime === 0 && golsAdv === 0) { golsTime = 1; golsAdv = 1; }
        const resultado = golsTime > golsAdv ? 'V' : (golsTime < golsAdv ? 'D' : 'E');
        estado.jogos.push({ adversario: adv, golsTime, golsAdv, resultado });
    }

    estado.fase = 'simulado';
    renderizarJogos();
    document.getElementById('mensagemAcao').textContent = '🏁 Simulação finalizada!';
    document.getElementById('btnRolar').disabled = true;
    document.getElementById('btnSimular').disabled = true;
    document.getElementById('dadoSorteado').textContent = '🏆 Copa do Brasil 2026';
}

function reiniciar() {
    estado.time = [];
    estado.jogos = [];
    estado.fase = 'draft';
    estado.opcoesAtuais = [];
    renderizarTime();
    renderizarOpcoes([]);
    renderizarJogos();
    document.getElementById('mensagemAcao').textContent = '🔄 Novo jogo!';
    document.getElementById('dadoSorteado').textContent = '🎲 Rolar Dado';
    document.getElementById('btnRolar').disabled = false;
    document.getElementById('btnSimular').disabled = false;
}

// INIT
document.addEventListener('DOMContentLoaded', function() {
    renderizarTime();
    renderizarOpcoes([]);
    renderizarJogos();
    document.getElementById('btnRolar').addEventListener('click', rolarDado);
    document.getElementById('btnSimular').addEventListener('click', simularCopa);
    document.getElementById('btnReiniciar').addEventListener('click', reiniciar);
    document.getElementById('mensagemAcao').textContent = '🎯 Clique em "Rolar Dado"';
});
