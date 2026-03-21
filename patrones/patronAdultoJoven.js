//0–1	Lactante
//1–5	Primera infancia
//6–11	Niñez
//12–17	Adolescencia
//18–29	Adulto joven
//30–49	Adulto
//50–69	Adulto mayor joven
//≥70	Adulto mayor

// Adulto joven (18–29 años) – valores de referencia generales
function AdultoJoven() {
  return {
    hemograma: {
      globulos_rojos: {          // millones/µL
        minimo: 4100000,
        maximo: 5900000
      },
      hemoglobina: {             // g/dL
        minimo: 12.5,
        maximo: 17.5
      },
      hematocrito: {             // %
        minimo: 37,
        maximo: 53
      },
      globulos_blancos: {        // /µL
        minimo: 4000,
        maximo: 11000
      },
      plaquetas: {               // /µL
        minimo: 150000,
        maximo: 450000
      }
    },

    glucemia: {
      glucosa: {                 // mg/dL (ayunas)
        minimo: 70,
        maximo: 100
      }
    },

    funcion_renal: {
      urea: {                    // mg/dL
        minimo: 15,
        maximo: 40
      },
      creatinina: {              // mg/dL
        minimo: 0.6,
        maximo: 1.3
      }
    },

    funcion_hepatica: {
      ast_tgo: {                 // U/L
        minimo: 10,
        maximo: 40
      },
      alt_tgp: {                 // U/L
        minimo: 7,
        maximo: 56
      },
      fosfatasa_alcalina: {      // U/L
        minimo: 40,
        maximo: 130
      },
      bilirrubina_total: {       // mg/dL
        minimo: 0.2,
        maximo: 1.2
      }
    },

    perfil_lipidico: {
      colesterol_total: {        // mg/dL
        minimo: 0,
        maximo: 200
      },
      ldl: {                     // mg/dL
        minimo: 0,
        maximo: 130
      },
      hdl: {                     // mg/dL
        minimo: 40,
        maximo: 100
      },
      trigliceridos: {           // mg/dL
        minimo: 0,
        maximo: 150
      }
    },

    electrolitos: {
      sodio: {                   // mEq/L
        minimo: 135,
        maximo: 145
      },
      potasio: {                 // mEq/L
        minimo: 3.5,
        maximo: 5.1
      },
      cloro: {                   // mEq/L
        minimo: 98,
        maximo: 107
      }
    },

    proteinas: {
      proteinas_totales: {       // g/dL
        minimo: 6.0,
        maximo: 8.3
      },
      albumina: {                // g/dL
        minimo: 3.5,
        maximo: 5.0
      }
    },

    coagulacion: {
      tp_inr: {                  // INR
        minimo: 0.8,
        maximo: 1.2
      },
      ttpa: {                    // segundos
        minimo: 25,
        maximo: 35
      }
    },

    marcadores_inflamatorios: {
      pcr: {                     // mg/L
        minimo: 0,
        maximo: 5
      },
      vsg: {                     // mm/h
        minimo: 0,
        maximo: 20
      }
    }
  };
}

module.exports = AdultoJoven;