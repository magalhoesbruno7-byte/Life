// Perguntas do ACL-QoL, fornecidas pelo Diogo
const perguntasJoelho = [
    // Etapa 1
    {
        texto: "Com relação à sua função global do joelho, o quanto você se sente prejudicado por episódios de falseio? Responda às duas partes relacionadas à gravidade e à frequência",
        tipo: "escala",
        escalas: [
            { indice: 0, minimo: "Graves episódios de falseio", maximo: "Leves episódios de falseio", nome: "Gravidade" },
            { indice: 1, minimo: "Constantemente falseia", maximo: "Nunca falseia", nome: "Frequência" }
        ]
    },
    // Etapa 2
    {
        texto: "Com qualquer tipo de atividade prolongada maior que 30 minutos, quanta dor ou desconforto você sente no seu joelho?",
        tipo: "escala",
        escalas: [
            { indice: 2, minimo: "Dor máxima", maximo: "Ausência de dor", nome: "Valor" }
        ]
    },
    // Etapa 3
    {
        texto: "Com relação à sua função global do joelho, o quanto você se sente comprometido por travamento ou perda de movimento em seu joelho?",
        tipo: "escala",
        escalas: [
            { indice: 3, minimo: "Severamente comprometido", maximo: "Sem comprometimento para tudo", nome: "Valor" }
        ]
    },
    // Etapa 4
    {
        texto: "Considere a função global do seu joelho e como se relaciona com a força dos seus músculos: o quanto você sente seu joelho fraco?",
        tipo: "escala",
        escalas: [
            { indice: 4, minimo: "Extremamente fraco", maximo: "Sem fraqueza", nome: "Valor" }
        ]
    },
    // Etapa 5
    {
        texto: "As próximas 4 questões são referentes ao desempenho no trabalho ou na escola. Caso não se aplique ao paciente, aperte o botão abaixo para mudar a situação do paciente de \"aplicável\" para \"não aplicável\". Depois aperte o botão de próximo para pular para as questões não aplicáveis.",
        tipo: "trabalho",
        escalas: []
    },
    // Etapa 6
    {
        texto: "Perguntas relacionadas à capacidade de trabalhar do paciente. Considere os últimos 3 meses. Com qualquer tipo de atividade prolongada maior que 30 minutos, quanta dor ou desconforto você sente no seu joelho?",
        tipo: "escala",
        escalas: [
            { indice: 5, minimo: "Dor máxima", maximo: "Ausência de dor", nome: "Valor" }
        ]
    },
    // Etapa 7
    {
        texto: "O quanto seu joelho compromete os movimentos de agachamento no trabalho?",
        tipo: "escala",
        escalas: [
            { indice: 6, minimo: "Gravemente comprometido", maximo: "Sem comprometimento", nome: "Valor" }
        ]
    },
    // Etapa 8
    {
        texto: "O quanto seu joelho compromete os movimentos de agachamento no trabalho?",
        tipo: "escala",
        escalas: [
            { indice: 7, minimo: "Extremamente preocupado", maximo: "Sem preocupação", nome: "Valor" }
        ]
    },
    // Etapa 9
    {
        texto: "Quanto você se sente preocupado por perder tempo da escola ou trabalho por causa do tratamento do seu joelho comprometido?",
        tipo: "escala",
        escalas: [
            { indice: 8, minimo: "Extremamente preocupado", maximo: "Sem preocupação", nome: "Valor" }
        ]
    },
    // Etapa 10
    {
        texto: "Quanta limitação você tem com movimentos de giro, torção repentina e mudanças de direção?",
        tipo: "escala",
        escalas: [
            { indice: 9, minimo: "Totalmente limitado", maximo: "Sem limitação", nome: "Valor" }
        ]
    },
    // Etapa 11
    {
        texto: "Quanto você se sente preocupado em suas atividades esportivas e recreativas resultarem em piora da condição do seu joelho?",
        tipo: "escala",
        escalas: [
            { indice: 10, minimo: "Extremamente preocupado", maximo: "Sem preocupação", nome: "Valor" }
        ]
    },
    // Etapa 12
    {
        texto: "Em comparação ao seu nível de desempenho atlético ou recreativo antes da lesão, classifique seu nível atual.",
        tipo: "escala",
        escalas: [
            { indice: 11, minimo: "Totalmente limitado", maximo: "Sem limitação", nome: "Valor" }
        ]
    },
    // Etapa 13
    {
        texto: "Com relação às atividades/esportes que você gostaria de estar envolvido atualmente, quanto suas expectativas diminuíram por causa da condição do seu joelho?",
        tipo: "escala",
        escalas: [
            { indice: 12, minimo: "Diminuíram extremamente", maximo: "Não diminuíram", nome: "Valor" }
        ]
    },
    // Etapa 14
    {
        texto: "Você tem praticado o seu esporte ou recreação com cautela?",
        tipo: "escala",
        escalas: [
            { indice: 13, minimo: "Sempre jogo com cautela", maximo: "Nunca jogo com cautela", nome: "Valor" }
        ]
    },
    // Etapa 15
    {
        texto: "Quanto você se sente preocupado do seu joelho sofrer um falseio quando está praticando esporte ou recreação?",
        tipo: "escala",
        escalas: [
            { indice: 14, minimo: "Extremamente preocupado", maximo: "Sem preocupação", nome: "Valor" }
        ]
    },
    // Etapa 16
    {
        texto: "Quanto você se sente preocupado com as condições ambientais, tais como um campo de jogo molhado, uma quadra dura, ou o tipo de piso do ginásio quando você está praticando o seu esporte ou recreação?",
        tipo: "escala",
        escalas: [
            { indice: 15, minimo: "Extremamente preocupado", maximo: "Sem preocupação", nome: "Valor" }
        ]
    },
    // Etapa 17
    {
        texto: "Você se sente frustrado em ter que se preocupar com seu joelho ao praticar seu esporte/recreação?",
        tipo: "escala",
        escalas: [
            { indice: 16, minimo: "Extremamente frustrado", maximo: "Sem frustração", nome: "Valor" }
        ]
    },
    // Etapa 18
    {
        texto: "Quanto para você é difícil não praticar seu esporte/recreação no mesmo nível antes da lesão?",
        tipo: "escala",
        escalas: [
            { indice: 17, minimo: "Extremamente difícil", maximo: "Sem dificuldade", nome: "Valor" }
        ]
    },
    // Etapa 19
    {
        texto: "Você se sente preocupado ao praticar esportes de contato?",
        tipo: "escala",
        escalas: [
            { indice: 18, minimo: "Extremamente preocupado", maximo: "Sem preocupação", nome: "Valor" }
        ]
    },
    // Etapa 20
    {
        texto: "As próximas perguntas são especificamente sobre os dois esportes/recreações mais importantes que você faz ou deseja fazer. Por favor, cite-os em ordem",
        tipo: "atividades",
        escalas: []
    },
    // Etapa 21
    {
        texto: "Quanto você se sente limitado em praticar seu esporte/recreação número \"1\"?",
        tipo: "escala",
        escalas: [
            { indice: 19, minimo: "Extremamente limitado", maximo: "Sem limitação", nome: "Valor" }
        ]
    },
    // Etapa 22
    {
        texto: "Quanto você se sente limitado em praticar seu esporte/recreação número \"2\"?",
        tipo: "escala",
        escalas: [
            { indice: 20, minimo: "Extremamente limitado", maximo: "Sem limitação", nome: "Valor" }
        ]
    },
    // Etapa 23
    {
        texto: "Quanto você se sente preocupado ao realizar atividades que dependem de você, por exemplo, cuidar de crianças pequenas e da casa, devido ao seu joelho comprometido?",
        tipo: "escala",
        escalas: [
            { indice: 21, minimo: "Extremamente preocupado", maximo: "Sem preocupação", nome: "Valor" }
        ]
    },
    // Etapa 24
    {
        texto: "Quanto a sua capacidade para se exercitar tem sido limitada por seu problema de joelho?",
        tipo: "escala",
        escalas: [
            { indice: 22, minimo: "Totalmente limitada", maximo: "Sem limitação", nome: "Valor" }
        ]
    },
    // Etapa 25
    {
        texto: "Quanto sua satisfação pela vida tem sido limitada por causa do seu problema no joelho?",
        tipo: "escala",
        escalas: [
            { indice: 23, minimo: "Totalmente limitada", maximo: "Sem limitação", nome: "Valor" }
        ]
    },
    // Etapa 26
    {
        texto: "Com que frequência você se lembra do seu problema do joelho?",
        tipo: "escala",
        escalas: [
            { indice: 24, minimo: "Todo tempo", maximo: "Nunca", nome: "Valor" }
        ]
    },
    // Etapa 27
    {
        texto: "Você está preocupado com seu joelho em relação às atividades diárias que você e sua família fazem juntos?",
        tipo: "escala",
        escalas: [
            { indice: 25, minimo: "Extremamente preocupado", maximo: "Sem preocupação", nome: "Valor" }
        ]
    },
    // Etapa 28
    {
        texto: "Quão você tem modificado seu estilo de vida para evitar atividades potencialmente prejudiciais para seu joelho?",
        tipo: "escala",
        escalas: [
            { indice: 26, minimo: "Modificou totalmente", maximo: "Não modificou", nome: "Valor" }
        ]
    },
    // Etapa 29
    {
        texto: "Você se sente preocupado que suas capacidades competitivas não estejam sendo alcançadas por causa do seu problema no joelho?",
        tipo: "escala",
        escalas: [
            { indice: 27, minimo: "Extremamente preocupado", maximo: "Sem preocupação", nome: "Valor" }
        ]
    },
    // Etapa 30
    {
        texto: "Você tem tido dificuldade em enfrentar psicologicamente o seu problema no joelho?",
        tipo: "escala",
        escalas: [
            { indice: 28, minimo: "Extremamente difícil", maximo: "Sem dificuldade", nome: "Valor" }
        ]
    },
    // Etapa 31
    {
        texto: "Quantas vezes você se sente apreensivo por causa do seu joelho comprometido?",
        tipo: "escala",
        escalas: [
            { indice: 29, minimo: "Todo tempo", maximo: "Nunca", nome: "Valor" }
        ]
    },
    // Etapa 32
    {
        texto: "Quanto você se sente incomodado com falta de confiança no seu joelho?",
        tipo: "escala",
        escalas: [
            { indice: 30, minimo: "Extremamente incomodado", maximo: "Sem incômodo", nome: "Valor" }
        ]
    },
    // Etapa 33
    {
        texto: "Quanto você se sente preocupado ao realizar atividades que dependem de você, por exemplo, cuidar de crianças pequenas e da casa, devido ao seu joelho comprometido?",
        tipo: "escala",
        escalas: [
            { indice: 31, minimo: "Extremamente preocupado", maximo: "Sem preocupação", nome: "Valor" }
        ]
    }
];
