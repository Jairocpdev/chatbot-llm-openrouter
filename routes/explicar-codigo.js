const express = require("express");
const controller = require("../controllers/explicarCodigoController");

const router = express.Router();

router.post("/explicar-codigo", controller.explicarCodigo);

module.exports = router;