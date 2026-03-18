//0–1	Lactante
//1–5	Primera infancia
//6–11	Niñez
//12–17	Adolescencia
//18–29	Adulto joven
//30–49	Adulto
//50–69	Adulto mayor joven
//≥70	Adulto mayor

function AdultoMayor() {
  return {
    hemograma: {
      globulos_rojos: {          // millones/µL
        minimo: 3800000,
        maximo: 5400000
      },
      hemoglobina: {             // g/dL
        minimo: 11,
        maximo: 16.5
      },
      hematocrito: {             // %
        minimo: 33,
        maximo: 48
      },
      globulos_blancos: {        // /µL
        minimo: 3500,
        maximo: 11000
      },
      plaquetas: {               // /µL
        minimo: 130000,
        maximo: 400000
      }
    },

    glucemia: {
      glucosa: {                 // mg/dL (ayunas)
        minimo: 70,
        maximo: 110 
      }
    },

    funcion_renal: {
      urea: {                    // mg/dL
        minimo: 20,
        maximo: 60
      },
      creatinina: {              // mg/dL
        minimo: 0.6,
        maximo: 1.5 
      }
    },

    funcion_hepatica: {
      ast_tgo: {                 // U/L
        minimo: 10,
        maximo: 45
      },
      alt_tgp: {                 // U/L
        minimo: 7,
        maximo: 50
      },
      fosfatasa_alcalina: {      // U/L
        minimo: 60,
        maximo: 150 
      },
      bilirrubina_total: {       // mg/dL
        minimo: 0.2,
        maximo: 1.5
      }
    },

    perfil_lipidico: {
      colesterol_total: {        // mg/dL
        minimo: 0,
        maximo: 220 
      },
      ldl: {                     // mg/dL
        minimo: 0,
        maximo: 140
      },
      hdl: {                     // mg/dL
        minimo: 40,
        maximo: 100
      },
      trigliceridos: {           // mg/dL
        minimo: 0,
        maximo: 180
      }
    },

    electrolitos: {
      sodio: {                   // mEq/L
        minimo: 134,
        maximo: 145
      },
      potasio: {                 // mEq/L
        minimo: 3.4,
        maximo: 5.3
      },
      cloro: {                   // mEq/L
        minimo: 97,
        maximo: 107
      }
    },

    proteinas: {
      proteinas_totales: {       // g/dL
        minimo: 5.5,
        maximo: 7.8
      },
      albumina: {                // g/dL
        minimo: 3.0,
        maximo: 4.5
      }
    },

    coagulacion: {
      tp_inr: {                  // INR
        minimo: 0.8,
        maximo: 1.4
      },
      ttpa: {                    // segundos
        minimo: 25,
        maximo: 38
      }
    },

    marcadores_inflamatorios: {
      pcr: {                     // mg/L
        minimo: 0,
        maximo: 8 
      },
      vsg: {                     // mm/h
        minimo: 0,
        maximo: 40  
      }
    }
  };
}

module.exports = AdultoMayor;