import Alpine from "https://cdn.jsdelivr.net/npm/alpinejs@3.17.5/dist/cdn.min.js"
import * as auxiliador from "Rotinas do gerador de questionarios.js"

document.addEventListener('alpine:init', () => {
          Alpine.store('sumario', {
            obrigatoriedade: false,
		        num_questoes: 1,
		        num_tipos_resposta: 1,
		        enunciado_inicial: "",
		        
          })
      })

Alpine.start()
