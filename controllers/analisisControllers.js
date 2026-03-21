const asyncHandler = require("express-async-handler");
const Analisis = require("../models/Analisis.js");
const axios = require("axios");
const fs = require("fs");
const FormData = require("form-data");
const evaluarParametro = require("../utils/evaluarParametro.js");
const selectorPatrones = require("../utils/selectorPatrones.js")

const obtenerAnalisisPorId = asyncHandler(async (req, res) => {
  try {
    const { id } = req.params;

    const analisis = await Analisis.findById(id);

    if (!analisis) {
      return res.status(404).json({ message: "Análisis no encontrado" });
    }

    // Seguridad: verificar que pertenezca al usuario autenticado
    if (analisis.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "No autorizado" });
    }

    res.json(analisis);

  } catch (error) {
    console.error("ERROR AL OBTENER ANALISIS POR ID:", error);
    res.status(500).json({ message: "Error al obtener el análisis" });
  }
});

const eliminarAnalisis = asyncHandler(async (req, res) => {
  try {
    const { id } = req.params;

    const analisis = await Analisis.findById(id);

    if (!analisis) {
      return res.status(404).json({ message: "Análisis no encontrado" });
    }

    // Seguridad: verificar que pertenezca al usuario autenticado
    if (analisis.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "No autorizado" });
    }

    await analisis.deleteOne();

    res.json({ message: "Análisis eliminado correctamente" });

  } catch (error) {
    console.error("ERROR AL ELIMINAR ANALISIS:", error);
    res.status(500).json({ message: "Error al eliminar el análisis" });
  }
});

const realizarAnalisis = asyncHandler(async (req, res) => {
  try {
    const { edad } = req.body;
    if (!edad) {
      return res.status(400).json({ error: "No se encontró la edad en el mensaje" });
    } else {
    console.log(edad);}
    if (!req.file) {
      return res.status(400).json({ error: "No se recibió ningún PDF" });
    } else {
    console.log(req.file);}

    // Crear form-data para enviar a n8n
    const formData = new FormData();
    formData.append(
      "file",
      fs.createReadStream(req.file.path),
      req.file.originalname
    );

    const patron = selectorPatrones(edad)();

    const n8nResponse = await axios.post(process.env.N8N_URI,
      formData,
      { headers: formData.getHeaders() }
    );

    let datos = n8nResponse.data;

      if (Array.isArray(datos)) {
        datos = datos[0]?.json || datos[0];
      }
      console.log("Datos procesados:", datos);
      console.log("patron:", patron);
      
    const revision = {
                    patron : {
                      comparacion: `Los datos serán comparados con el rango etario ${edad}`
                    },
                    datos_paciente: {
                      nombre: datos.datos_paciente.nombre,
                      fecha: datos.datos_paciente.fecha
                    },
                    hemograma: {
                      globulos_rojos: {
                        valor: datos.hemograma.globulos_rojos,
                        estado: evaluarParametro(
                          datos.hemograma.globulos_rojos,
                          patron.hemograma.globulos_rojos
                        )
                      },
                      hemoglobina: {
                        valor: datos.hemograma.hemoglobina,
                        estado: evaluarParametro(
                          datos.hemograma.hemoglobina,
                          patron.hemograma.hemoglobina
                        )
                      },
                      hematocrito: {
                        valor: datos.hemograma.hematocrito,
                        estado: evaluarParametro(
                          datos.hemograma.hematocrito,
                          patron.hemograma.hematocrito
                        )
                      },
                      globulos_blancos: {
                        valor: datos.hemograma.globulos_blancos,
                        estado: evaluarParametro(
                          datos.hemograma.globulos_blancos,
                          patron.hemograma.globulos_blancos
                        )
                      },
                      plaquetas: {
                        valor: datos.hemograma.plaquetas,
                        estado: evaluarParametro(
                          datos.hemograma.plaquetas,
                          patron.hemograma.plaquetas
                        )
                      }
                    },
                    glucemia: {
                      glucosa: {
                        valor: datos.glucemia.glucosa,
                        estado: evaluarParametro(
                          datos.glucemia.glucosa,
                          patron.glucemia.glucosa
                        )
                      }
                    },
                    funcion_renal: {
                      urea: {
                        valor: datos.funcion_renal.urea,
                        estado: evaluarParametro(
                          datos.funcion_renal.urea,
                          patron.funcion_renal.urea
                        )
                      },
                      creatinina: {
                        valor: datos.funcion_renal.creatinina,
                        estado: evaluarParametro(
                          datos.funcion_renal.creatinina,
                          patron.funcion_renal.creatinina
                        )
                      }
                    },
                    funcion_hepatica: {
                      ast_tgo: {
                        valor: datos.funcion_hepatica.ast_tgo,
                        estado: evaluarParametro(
                          datos.funcion_hepatica.ast_tgo,
                          patron.funcion_hepatica.ast_tgo
                        )
                      },
                      alt_tgp: {
                        valor: datos.funcion_hepatica.alt_tgp,
                        estado: evaluarParametro(
                          datos.funcion_hepatica.alt_tgp,
                          patron.funcion_hepatica.alt_tgp
                        )
                      },
                      fosfatasa_alcalina: {
                        valor: datos.funcion_hepatica.fosfatasa_alcalina,
                        estado: evaluarParametro(
                          datos.funcion_hepatica.fosfatasa_alcalina,
                          patron.funcion_hepatica.fosfatasa_alcalina
                        )
                      },
                      bilirrubina_total: {
                        valor: datos.funcion_hepatica.bilirrubina_total,
                        estado: evaluarParametro(
                          datos.funcion_hepatica.bilirrubina_total,
                          patron.funcion_hepatica.bilirrubina_total
                        )
                      }
                    },
                    perfil_lipidico: {
                      colesterol_total: {
                        valor: datos.perfil_lipidico.colesterol_total,
                        estado: evaluarParametro(
                          datos.perfil_lipidico.colesterol_total,
                          patron.perfil_lipidico.colesterol_total
                        )
                      },
                      ldl: {
                        valor: datos.perfil_lipidico.ldl,
                        estado: evaluarParametro(
                          datos.perfil_lipidico.ldl,
                          patron.perfil_lipidico.ldl
                        )
                      },
                      hdl: {
                        valor: datos.perfil_lipidico.hdl,
                        estado: evaluarParametro(
                          datos.perfil_lipidico.hdl,
                          patron.perfil_lipidico.hdl
                        )
                      },
                      trigliceridos: {
                        valor: datos.perfil_lipidico.trigliceridos,
                        estado: evaluarParametro(
                          datos.perfil_lipidico.trigliceridos,
                          patron.perfil_lipidico.trigliceridos
                        )
                      }
                    },
                    electrolitos: {
                      sodio: {
                        valor: datos.electrolitos.sodio,
                        estado: evaluarParametro(
                          datos.electrolitos.sodio,
                          patron.electrolitos.sodio
                        )
                      },
                      potasio: {
                        valor: datos.electrolitos.potasio,
                        estado: evaluarParametro(
                          datos.electrolitos.potasio,
                          patron.electrolitos.potasio
                        )
                      },
                      cloro: {
                        valor: datos.electrolitos.cloro,
                        estado: evaluarParametro(
                          datos.electrolitos.cloro,
                          patron.electrolitos.cloro
                        )
                      }
                    },
                    proteinas: {
                      proteinas_totales: {
                        valor: datos.proteinas.proteinas_totales,
                        estado: evaluarParametro(
                          datos.proteinas.proteinas_totales,
                          patron.proteinas.proteinas_totales
                        )
                      },
                      albumina: {
                        valor: datos.proteinas.albumina,
                        estado: evaluarParametro(
                          datos.proteinas.albumina,
                          patron.proteinas.albumina
                        )
                      }
                    },
                    coagulacion: {
                      tp_inr: {
                        valor: datos.coagulacion.tp_inr,
                        estado: evaluarParametro(
                          datos.coagulacion.tp_inr,
                          patron.coagulacion.tp_inr
                        )
                      },
                      ttpa: {
                        valor: datos.coagulacion.ttpa,
                        estado: evaluarParametro(
                          datos.coagulacion.ttpa,
                          patron.coagulacion.ttpa
                        )
                      }
                    },
                    marcadores_inflamatorios: {
                      pcr: {
                      valor : datos.marcadores_inflamatorios.pcr,
                      estado : evaluarParametro(
                        datos.marcadores_inflamatorios.pcr,
                        patron.marcadores_inflamatorios.pcr
                      )},
                      vsg: {
                        valor : datos.marcadores_inflamatorios.vsg,
                        estado : evaluarParametro(
                          datos.marcadores_inflamatorios.vsg,
                          patron.marcadores_inflamatorios.vsg
                        )}
                    }
                  };
  res.json(revision)

  } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error procesando el PDF" });
  }
  finally {
    const filePath = req.file?.path;

    if (filePath && fs.existsSync(filePath)) {
      fs.unlink(filePath, (err) => {
        if (err) console.error("Error eliminando archivo:", err.message);
        else console.log("Archivo eliminado:", filePath);
      });
    }
  }
});

const guardarAnalisis = asyncHandler(async (req, res) => {

  const { resultado } = req.body;

  if (!resultado) {
    return res.status(400).json({ message: "No se recibió el análisis" });
  }

  const nuevoAnalisis = new Analisis({
    user: req.user.id,
    fecha: new Date(),
    nombrePaciente: resultado.datos_paciente.nombre,
    resultado
  });

  const analisisGuardado = await nuevoAnalisis.save();

  res.status(201).json(analisisGuardado);

});

const obtenerAnalisis = asyncHandler(async (req, res) => {
  try {

    const analisis = await Analisis
      .find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json(analisis);

  } catch (error) {
    console.error("ERROR AL OBTENER ANALISIS:", error);
    res.status(500).json({ message: "Error al obtener los análisis" });
  }
});

module.exports = {
  guardarAnalisis,
  obtenerAnalisis,
  realizarAnalisis,
  obtenerAnalisisPorId,
  eliminarAnalisis
};