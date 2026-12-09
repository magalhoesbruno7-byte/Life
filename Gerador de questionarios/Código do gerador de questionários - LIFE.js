import Alpine from "alpine-cdn";
import * as auxiliador from "rotinas-vanilla";

export function inicializador() {
    Alpine.store('sumario', {
        obrigatoriedade: false,
        num_questoes: 1,
        num_tipos_resposta: 1,
        enunciado_inicial: "",

        validade_sumario() {
            auxiliador.validador_num_questoes_num_tipos_resposta();
        }
    });

    Alpine.store('rotina', {
        converter_utf8(atributo_alpine) {
            return auxiliador.converter_utf8(atributo_alpine);
        }
    });

    window.Alpine = Alpine;
    Alpine.start();
}
