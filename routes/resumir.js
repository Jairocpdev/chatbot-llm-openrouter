const express = require("express");
const controller = require("../controllers/resumirController");

const router = express.Router();

/**
 * @openapi
 * /resumir:
 *   post:
 *     summary: Resume um texto
 *     tags:
 *       - Resumo
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               texto:
 *                 type: string
 *                 example: "A Segunda Guerra Mundial..."
 *     responses:
 *       200:
 *         description: Resumo gerado
 */
router.post("/resumir", controller.resumir);

module.exports = router;