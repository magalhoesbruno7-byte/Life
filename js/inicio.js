// Termos da pesquisa
const termos = {
    tornozelo: 'tornozelo pé',
    joelho: 'joelho acl-qol acl qol aclqol ligamento cruzado anterior',
    lombar: 'lombar coluna oswestry odi roland-morris rmdq start back sbst demonstração demo',
    ombro: 'ombro',
    cotovelo: 'cotovelo e mão',
    cervical: 'cervical pescoço'
};

// Deixa o texto sem acentos e em minúsculo
function normalizar(texto) {
    texto = texto.toLowerCase();
    // Separa os acentos das letras para poder remover
    texto = texto.normalize('NFD');
    texto = texto.replace(/[\u0300-\u036f]/g, '');
    return texto;
}


// Elementos da pesquisa
const busca = document.querySelector('#busca');
const cartoes = document.querySelectorAll('.cartao-regiao');
const aviso = document.querySelector('#sem-resultados');
const acessoRapido = document.querySelector('#acesso-rapido');


// Pesquisa
busca.addEventListener('input', pesquisar);

function pesquisar() {
    let texto = normalizar(busca.value.trim());
    let encontrados = 0;

    for (let i = 0; i < cartoes.length; i++) {
        let cartao = cartoes[i];
        let regiao = cartao.dataset.regiao;
        let nome = normalizar(termos[regiao]);

        if (nome.includes(texto)) {
            cartao.hidden = false;
            encontrados++;
        } else {
            cartao.hidden = true;
        }
    }

    // Mostra o atalho quando combina com a pesquisa
    let termosAtalho = normalizar('oswestry odi lombar coluna demonstração demo');

    if (termosAtalho.includes(texto)) {
        acessoRapido.hidden = false;
    } else {
        acessoRapido.hidden = true;
    }

    // Aviso sem resultados
    if (encontrados > 0) {
        aviso.hidden = true;
    } else {
        aviso.hidden = false;
    }
}
