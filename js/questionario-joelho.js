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
        resumoAberto: false,

        // Calcula a pontuação conforme o código do Diogo
        calcularResultado() {
            this.resultadoBruto = 0;

            // As respostas de trabalho ficam nos índices 5 a 8
            for (let i = 0; i < this.respostas.length; i++) {
                if (this.mostrarNoRelatorio(i)) {
                    this.resultadoBruto += this.respostas[i];
                }
            }

            this.percentual = Math.round(this.resultadoBruto / this.pontuacaoMaxima() * 100);
        },

        // Cada escala vale até 10 pontos (32 escalas ou 28 sem trabalho)
        pontuacaoMaxima() {
            if (this.naoAplicavel) {
                return 280;
            } else {
                return 320;
            }
        },

        // Na etapa dos esportes, os dois campos precisam ser preenchidos
        podeAvancar() {
            if (this.etapa === 20) {
                if (this.atividades[0].trim() === '' || this.atividades[1].trim() === '') {
                    return false;
                }
            }

            return true;
        },

        // Avança e pula as quatro etapas de trabalho, se necessário
        proxima() {
            if (!this.podeAvancar()) {
                return;
            }

            if (this.etapa === 5 && this.naoAplicavel) {
                this.etapa = 10;
            } else if (this.etapa <= this.perguntas.length) {
                this.etapa++;
            }

            if (this.etapa > this.perguntas.length) {
                this.calcularResultado();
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

        // Ignora os quatro índices de trabalho no cálculo e no relatório
        mostrarNoRelatorio(indice) {
            if (this.naoAplicavel && indice >= 5 && indice <= 8) {
                return false;
            }

            return true;
        },

        // Mostra ou esconde o restante das respostas
        alternarResumo() {
            if (this.resumoAberto) {
                this.resumoAberto = false;
            } else {
                this.resumoAberto = true;
            }
        },

        exportar() {
            if (this.etapa > this.perguntas.length) {
                window.print();
            }
        },

        // Volta para a primeira pergunta sem apagar as respostas
        editarRespostas() {
            this.resumoAberto = false;
            this.etapa = 1;
        },

        reiniciar() {
            if (window.confirm('Apagar as respostas e começar de novo?')) {
                this.respostas = criarRespostasJoelho();
                this.atividades = ['', ''];
                this.naoAplicavel = false;
                this.resultadoBruto = 0;
                this.percentual = 0;
                this.resumoAberto = false;
                this.etapa = 1;
            }
        }
    };
}
