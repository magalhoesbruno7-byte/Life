import Alpine from "alpine-cdn";

export function converter_utf8(atributo_alpine) {
    const conversor_utf8 = new TextEncoder();
    return conversor_utf8.encode(String(atributo_alpine));
}

export function validador_num_questoes_num_tipos_resposta() {
    const sumario = Alpine.store('sumario');
    if (sumario.num_questoes < sumario.num_tipos_resposta) {
        [sumario.num_questoes, sumario.num_tipos_resposta] = [sumario.num_tipos_resposta, sumario.num_questoes];
    }
}
