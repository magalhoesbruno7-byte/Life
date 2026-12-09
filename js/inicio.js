// Termos da pesquisa
const termos = {
    tornozelo: 'tornozelo pé',
    joelho: 'joelho',
    lombar: 'lombar coluna oswestry odi roland-morris rmdq start back sbst demonstração demo',
    ombro: 'ombro',
    cotovelo: 'cotovelo e mão',
    cervical: 'cervical pescoço'
};

// Deixa o texto sem acentos e em minúsculo
function normalizar(texto) {
    texto = texto.toLowerCase();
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
    acessoRapido.hidden = !normalizar('oswestry odi lombar coluna demonstração demo').includes(texto);

    // Aviso sem resultados
    aviso.hidden = encontrados > 0;
}
