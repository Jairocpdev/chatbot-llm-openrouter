const express = require("express");
const controller = require("../controllers/chatController");

const router = express.Router();

/**
 * @openapi
 * /chat:
 *   post:
 *     summary: Conversa com a IA
 *     tags:
 *       - Chat
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               mensagem:
 *                 type: string
 *                 example: "O que é JavaScript?"
 *     responses:
 *       200:
 *         description: Resposta da IA
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 resposta:
 *                   type: string
 */
router.post("/chat", controller.chat);

module.exports = router;