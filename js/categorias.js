// Regiões do site
const regioes = {
    tornozelo: 'Tornozelo',
    joelho: 'Joelho',
    lombar: 'Lombar',
    ombro: 'Ombro',
    cotovelo: 'Cotovelo e mão',
    cervical: 'Pescoço'
};


// Pega a região pela URL
const parametros = new URLSearchParams(window.location.search);
let regiao = parametros.get('regiao');

if (!regiao) {
    regiao = 'lombar';
}

let nome = 'Região indisponível';

if (Object.hasOwn(regioes, regiao)) {
    nome = regioes[regiao];
}


// Mostra a região selecionada
document.querySelector('#nome-regiao').textContent = nome;
document.title = 'LIFE - ' + nome;


// Só a lombar por enquanto
const lista = document.querySelector('#lista-questionarios');
const aviso = document.querySelector('#em-construcao');

if (regiao === 'lombar') {
    lista.hidden = false;
    aviso.hidden = true;
} else {
    lista.hidden = true;
    aviso.hidden = false;
}
