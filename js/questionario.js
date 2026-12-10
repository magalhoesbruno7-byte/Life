// Cria as respostas vazias
function criarRespostas(quantidade) {
    let respostas = [];

    for (let i = 0; i < quantidade; i++) {
        respostas.push('');
    }

    return respostas;
}


// Questionário
function questionario() {
    return {
        etapa: 1,
        perguntas: perguntas,
        respostas: criarRespostas(perguntas.length),

        // Avança uma pergunta
        proxima() {
            if (this.etapa <= this.perguntas.length) {
                if (this.respostas[this.etapa - 1] !== '') {
                    this.etapa++;
                }
            }
        },

        // Volta uma pergunta
        anterior() {
            if (this.etapa > 1) {
                this.etapa--;
            }
        },

        // Conta as perguntas respondidas
        respondidas() {
            let total = 0;

            for (let i = 0; i < this.respostas.length; i++) {
                if (this.respostas[i] !== '') {
                    total++;
                }
            }

            return total;
        },

        // Pega o texto da resposta
        textoResposta(indice) {
            let opcoes = this.perguntas[indice].opcoes;
            let resposta = this.respostas[indice];

            for (let i = 0; i < opcoes.length; i++) {
                if (opcoes[i].valor === resposta) {
                    return opcoes[i].texto;
                }
            }

            return 'Não respondida';
        },

        // Exporta o resultado
        exportar() {
            if (this.etapa > this.perguntas.length &&
                this.respondidas() === this.perguntas.length) {
                window.print();
            }
        },

        // Volta ao início sem apagar as respostas
        editarRespostas() {
            this.etapa = 1;
        },

        // Reinicia o questionário
        reiniciar() {
            if (window.confirm('Apagar as respostas e começar de novo?')) {
                this.respostas = criarRespostas(this.perguntas.length);
                this.etapa = 1;
            }
        }
    };
}
