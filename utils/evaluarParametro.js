function evaluarParametro(valor, referencia) {
  if (
      valor === null || valor === undefined || valor === "" || valor === "0" || valor === 0
  ) {
    return "no_encontrado";
  }

  const numero = Number(valor);

  if (isNaN(numero)) {
    return "no_encontrado";
  }

  if (numero < referencia.minimo) {
    return "bajo";
  }

  if (numero > referencia.maximo) {
    return "alto";
  }

  return "normal";
}

module.exports = evaluarParametro;
