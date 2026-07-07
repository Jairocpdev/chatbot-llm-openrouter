const express = require("express");
const controller = require("../controllers/explicarCodigoController");

const router = express.Router();

/**
 * @openapi
 * /explicar-codigo:
 *   post:
 *     summary: Explica um código
 *     tags:
 *       - Código
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               codigo:
 *                 type: string
 *                 example: "for(let i=0;i<10;i++){console.log(i)}"
 *     responses:
 *       200:
 *         description: Explicação do código
 */
router.post("/explicar-codigo", controller.explicarCodigo);

module.exports = router;