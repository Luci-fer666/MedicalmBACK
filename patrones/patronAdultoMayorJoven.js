//0–1	Lactante
//1–5	Primera infancia
//6–11	Niñez
//12–17	Adolescencia
//18–29	Adulto joven
//30–49	Adulto
//50–69	Adulto mayor joven
//≥70	Adulto mayor

function AdultoMayorJoven() {
  return {
    hemograma: {
      globulos_rojos: { minimo: 4000000, maximo: 5600000},
      hemoglobina: {minimo: 11.5, maximo: 17},
      hematocrito: {minimo: 35,maximo: 50},
      globulos_blancos: { minimo: 4000,maximo: 11000},
      plaquetas: {               // /µL
        minimo: 140000, 
        maximo: 400000
      }
    },

    glucemia: {
      glucosa: {                 // mg/dL (ayunas)
        minimo: 70,
        maximo: 105  
      }
    },

    funcion_renal: {
      urea: {                    // mg/dL
        minimo: 20, 
        maximo: 50
      },
      creatinina: {              // mg/dL
        minimo: 0.6,
        maximo: 1.4 
      }
    },

    funcion_hepatica: {
      ast_tgo: {                 // U/L
        minimo: 10,
        maximo: 40
      },
      alt_tgp: {                 // U/L
        minimo: 7,
        maximo: 50
      },
      fosfatasa_alcalina: {      // U/L
        minimo: 50,
        maximo: 140   
      },
      bilirrubina_total: {       // mg/dL
        minimo: 0.2,
        maximo: 1.3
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
        maximo: 160 
      }
    },

    electrolitos: {
      sodio: {                   // mEq/L
        minimo: 135,
        maximo: 145
      },
      potasio: {                 // mEq/L
        minimo: 3.5,
        maximo: 5.2
      },
      cloro: {                   // mEq/L
        minimo: 98,
        maximo: 107
      }
    },

    proteinas: {
      proteinas_totales: {       // g/dL
        minimo: 5.8, 
        maximo: 8.0
      },
      albumina: {                // g/dL
        minimo: 3.2,  
        maximo: 4.8
      }
    },

    coagulacion: {
      tp_inr: {                  // INR
        minimo: 0.8,
        maximo: 1.3  
      },
      ttpa: {                    // segundos
        minimo: 25,
        maximo: 36
      }
    },

    marcadores_inflamatorios: {
      pcr: {                     // mg/L
        minimo: 0,
        maximo: 6   
      },
      vsg: {                     // mm/h
        minimo: 0,
        maximo: 30   
      }
    }
  };
}

module.exports = AdultoMayorJoven;