const express = require('express');
const router = express.Router();
const multer = require("multer");
const upload = multer({ dest: "uploads/" });

const authMiddleware = require('../middleware/authMiddleware.js');

const {guardarAnalisis, obtenerAnalisis, realizarAnalisis, obtenerAnalisisPorId, eliminarAnalisis} = require('../controllers/analisisControllers.js');

router.post("/upload", upload.single("pdf"), realizarAnalisis);

router.post('/guardar', authMiddleware, guardarAnalisis);

router.get("/:id", authMiddleware, obtenerAnalisisPorId);

router.delete("/:id", authMiddleware, eliminarAnalisis);

router.get('/', authMiddleware, obtenerAnalisis);

module.exports = router;
