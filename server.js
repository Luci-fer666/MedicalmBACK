require("dotenv").config();
const express = require("express");
const cors = require("cors");
const conectarBD = require("./config/db.js");
const { notFound, errorHandlerServer } = require("./middleware/errorHandlers");

const app = express();

conectarBD();

app.use(express.json());
app.use(cors({
  origin: [
    "https://hermanos-jota-ecomerce.netlify.app",
    "http://localhost:3000"
  ]
}))

const logger = require('./utils/logger.js');
app.use(logger);

// Routers
const userRoutes = require('./routes/userRoutes');
const analisisRoutes = require('./routes/analisisRoutes');

app.use('/api/users', userRoutes);
app.use('/api/mis-analisis', analisisRoutes);

// Ruta raíz solo para checkear que el servidor está vivo
app.get('/', (req, res) => {
  res.json({ message: 'Servidor de Medicalm' });
});

// -----------------
// MANEJO DE ERRORES

// Middleware para rutas no encontradas (404)
app.use(notFound);

// Middleware de manejo de errores
app.use(errorHandlerServer);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});

