//0–1	Lactante
//1–5	Primera infancia
//6–11	Niñez
//12–17	Adolescencia
//18–29	Adulto joven
//30–49	Adulto
//50–69	Adulto mayor joven
//≥70	Adulto mayor

function PrimeraInfancia() {
  return {
    hemograma: {
      globulos_rojos: { minimo: 3500000, maximo: 5200000 },
      hemoglobina: { minimo: 11, maximo: 14 },
      hematocrito: { minimo: 33, maximo: 42 },
      globulos_blancos: { minimo: 5000, maximo: 15000 },
      plaquetas: { minimo: 150000, maximo: 450000 }
    },

    glucemia: {
      glucosa: { minimo: 65, maximo: 100 }
    },

    funcion_renal: {
      urea: { minimo: 10, maximo: 30 },
      creatinina: { minimo: 0.3, maximo: 0.7 }
    },

    funcion_hepatica: {
      ast_tgo: { minimo: 15, maximo: 50 },
      alt_tgp: { minimo: 10, maximo: 40 },
      fosfatasa_alcalina: { minimo: 150, maximo: 350 },
      bilirrubina_total: { minimo: 0.2, maximo: 1.2 }
    },

    perfil_lipidico: {
      colesterol_total: { minimo: 0, maximo: 170 },
      ldl: { minimo: 0, maximo: 110 },
      hdl: { minimo: 40, maximo: 100 },
      trigliceridos: { minimo: 0, maximo: 100 }
    },

    electrolitos: {
      sodio: { minimo: 135, maximo: 145 },
      potasio: { minimo: 3.5, maximo: 5.2 },
      cloro: { minimo: 98, maximo: 107 }
    },

    proteinas: {
      proteinas_totales: { minimo: 5.5, maximo: 7.5 },
      albumina: { minimo: 3.5, maximo: 5.0 }
    },

    coagulacion: {
      tp_inr: { minimo: 0.8, maximo: 1.2 },
      ttpa: { minimo: 26, maximo: 38 }
    },

    marcadores_inflamatorios: {
      pcr: { minimo: 0, maximo: 5 },
      vsg: { minimo: 0, maximo: 15 }
    }
  };
}

module.exports = PrimeraInfancia;