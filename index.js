require("dotenv").config();

const express = require("express");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

const chatRoutes = require("./routes/chat");
const resumirRoutes = require("./routes/resumir");
const explicarCodigoRoutes = require("./routes/explicar-codigo");

const app = express();

app.use(express.json());

// Rota raiz adicionada para evitar o erro "CANNOT GET /"
app.get("/", (req, res) => {
    res.send("API do Chatbot LLM ativa! Acesse /api-docs para ver a documentação.");
});

app.use(chatRoutes);
app.use(resumirRoutes);
app.use(explicarCodigoRoutes);

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

// Configuração de porta corrigida para o ambiente do Railway
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
