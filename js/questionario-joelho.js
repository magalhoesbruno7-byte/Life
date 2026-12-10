// Cria as respostas com o valor inicial do questionário original
function criarRespostasJoelho() {
    let respostas = [];

    for (let i = 0; i < 32; i++) {
        respostas.push(5);
    }

    return respostas;
}


// Questionário do joelho (ACL-QoL)
function questionarioJoelho() {
    return {
        etapa: 1,
        perguntas: perguntasJoelho,
        respostas: criarRespostasJoelho(),
        atividades: ['', ''],
        naoAplicavel: false,
        resultadoBruto: 0,
        percentual: 0,

        // Calcula a pontuação conforme o código do Diogo
        calcularResultado() {
            this.resultadoBruto = 0;

            for (let i = 0; i < this.respostas.length; i++) {
                if (!this.naoAplicavel || i < 5 || i > 8) {
                    this.resultadoBruto += this.respostas[i];
                }
            }

            this.percentual = Math.round(this.resultadoBruto / this.pontuacaoMaxima() * 100);
        },

        pontuacaoMaxima() {
            if (this.naoAplicavel) {
                return 280;
            }
            return 320;
        },

        // Pula as quatro perguntas de trabalho quando não se aplicam
        proxima() {
            if (this.etapa === 5 && this.naoAplicavel) {
                this.etapa = 10;
            } else if (this.etapa === 20 && (!this.atividades[0].trim() || !this.atividades[1].trim())) {
                return;
            } else if (this.etapa <= this.perguntas.length) {
                this.etapa++;
                if (this.etapa > this.perguntas.length) {
                    this.calcularResultado();
                }
            }
        },

        anterior() {
            if (this.etapa === 10 && this.naoAplicavel) {
                this.etapa = 5;
            } else if (this.etapa > 1) {
                this.etapa--;
            }
        },

        // Número de etapas considerando as perguntas puladas
        totalEtapas() {
            if (this.naoAplicavel) {
                return this.perguntas.length - 4;
            }
            return this.perguntas.length;
        },

        etapaAtual() {
            if (this.naoAplicavel && this.etapa >= 10) {
                return this.etapa - 4;
            }
            return this.etapa;
        },

        mostrarNoRelatorio(indice) {
            return !this.naoAplicavel || indice < 5 || indice > 8;
        },

        exportar() {
            if (this.etapa > this.perguntas.length) {
                window.print();
            }
        },

        editarRespostas() {
            this.etapa = 1;
        },

        reiniciar() {
            if (window.confirm('Apagar as respostas e começar de novo?')) {
                this.respostas = criarRespostasJoelho();
                this.atividades = ['', ''];
                this.naoAplicavel = false;
                this.resultadoBruto = 0;
                this.percentual = 0;
                this.etapa = 1;
            }
        }
    };
}
