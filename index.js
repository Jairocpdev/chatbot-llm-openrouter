require("dotenv").config();

const express = require("express");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

const chatRoutes = require("./routes/chat");
const resumirRoutes = require("./routes/resumir");
const explicarCodigoRoutes = require("./routes/explicar-codigo");

const app = express();

app.use(express.json());

app.use(chatRoutes);
app.use(resumirRoutes);
app.use(explicarCodigoRoutes);

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.get("/", (req, res) => {
    res.json({
        projeto: "ChatBot LLM API",
        status: "Online",
        documentacao: "/api-docs"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});