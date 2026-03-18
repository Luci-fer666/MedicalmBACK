const mongoose = require("mongoose");

const analisisSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  fecha: {
    type: Date,
    default: Date.now
  },
  nombrePaciente: {
    type: String,
    required: true
  },
  resultado: {
    type: Object,
    required: true
  }
});

module.exports = mongoose.model("Analisis", analisisSchema);