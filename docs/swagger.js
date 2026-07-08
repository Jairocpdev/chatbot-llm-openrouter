const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const SERVER_URL = process.env.RAILWAY_PUBLIC_DOMAIN
    ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`
    : `http://localhost:${process.env.PORT || 3000}`;

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "ChatBot LLM API",
            version: "1.0.0",
            description: "API desenvolvida em Node.js utilizando Express e OpenRouter."
        },
        servers: [
            {
                url: SERVER_URL,
                description: "Servidor da API"
            }
        ]
    },

    apis: [
        path.join(__dirname, "../routes/chat.js"),
        path.join(__dirname, "../routes/resumir.js"),
        path.join(__dirname, "../routes/explicar-codigo.js")
    ]
};

module.exports = swaggerJsdoc(options);