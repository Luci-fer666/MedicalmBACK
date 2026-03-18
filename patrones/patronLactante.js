//0–1	Lactante
//1–5	Primera infancia
//6–11	Niñez
//12–17	Adolescencia
//18–29	Adulto joven
//30–49	Adulto
//50–69	Adulto mayor joven
//≥70	Adulto mayor

function Lactante() {
  return {
    hemograma: {
      globulos_rojos: { minimo: 3000000, maximo: 5000000 },
      hemoglobina: { minimo: 10, maximo: 18 },
      hematocrito: { minimo: 30, maximo: 55 },
      globulos_blancos: { minimo: 6000, maximo: 17000 },
      plaquetas: { minimo: 150000, maximo: 450000 }
    },

    glucemia: {
      glucosa: { minimo: 60, maximo: 100 }
    },

    funcion_renal: {
      urea: { minimo: 10, maximo: 30 },
      creatinina: { minimo: 0.2, maximo: 0.6 }
    },

    funcion_hepatica: {
      ast_tgo: { minimo: 20, maximo: 60 },
      alt_tgp: { minimo: 10, maximo: 50 },
      fosfatasa_alcalina: { minimo: 150, maximo: 400 },
      bilirrubina_total: { minimo: 0.2, maximo: 1.5 }
    },

    perfil_lipidico: {
      colesterol_total: { minimo: 0, maximo: 170 },
      ldl: { minimo: 0, maximo: 110 },
      hdl: { minimo: 30, maximo: 100 },
      trigliceridos: { minimo: 0, maximo: 100 }
    },

    electrolitos: {
      sodio: { minimo: 135, maximo: 145 },
      potasio: { minimo: 3.5, maximo: 5.5 },
      cloro: { minimo: 98, maximo: 107 }
    },

    proteinas: {
      proteinas_totales: { minimo: 5.0, maximo: 7.0 },
      albumina: { minimo: 3.0, maximo: 4.5 }
    },

    coagulacion: {
      tp_inr: { minimo: 0.8, maximo: 1.3 },
      ttpa: { minimo: 28, maximo: 40 }
    },

    marcadores_inflamatorios: {
      pcr: { minimo: 0, maximo: 5 },
      vsg: { minimo: 0, maximo: 15 }
    }
  };
}

module.exports = Lactante;