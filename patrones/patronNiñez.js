//0–1	Lactante
//1–5	Primera infancia
//6–11	Niñez
//12–17	Adolescencia
//18–29	Adulto joven
//30–49	Adulto
//50–69	Adulto mayor joven
//≥70	Adulto mayor

function Ninez() {
  return {
    hemograma: {
      globulos_rojos: { minimo: 4000000, maximo: 5500000 },
      hemoglobina: { minimo: 11.5, maximo: 15.5 },
      hematocrito: { minimo: 35, maximo: 45 },
      globulos_blancos: { minimo: 4500, maximo: 13500 },
      plaquetas: { minimo: 150000, maximo: 450000 }
    },

    glucemia: {
      glucosa: { minimo: 70, maximo: 100 }
    },

    funcion_renal: {
      urea: { minimo: 10, maximo: 35 },
      creatinina: { minimo: 0.4, maximo: 0.9 }
    },

    funcion_hepatica: {
      ast_tgo: { minimo: 10, maximo: 40 },
      alt_tgp: { minimo: 7, maximo: 40 },
      fosfatasa_alcalina: { minimo: 130, maximo: 300 },
      bilirrubina_total: { minimo: 0.2, maximo: 1.2 }
    },

    perfil_lipidico: {
      colesterol_total: { minimo: 0, maximo: 170 },
      ldl: { minimo: 0, maximo: 110 },
      hdl: { minimo: 40, maximo: 100 },
      trigliceridos: { minimo: 0, maximo: 130 }
    },

    electrolitos: {
      sodio: { minimo: 135, maximo: 145 },
      potasio: { minimo: 3.5, maximo: 5.1 },
      cloro: { minimo: 98, maximo: 107 }
    },

    proteinas: {
      proteinas_totales: { minimo: 6.0, maximo: 8.0 },
      albumina: { minimo: 3.5, maximo: 5.0 }
    },

    coagulacion: {
      tp_inr: { minimo: 0.8, maximo: 1.2 },
      ttpa: { minimo: 25, maximo: 35 }
    },

    marcadores_inflamatorios: {
      pcr: { minimo: 0, maximo: 5 },
      vsg: { minimo: 0, maximo: 20 }
    }
  };
}

module.exports = Ninez;