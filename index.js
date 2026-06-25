require("dotenv").config();

console.log("CHAVE:", process.env.OPENROUTER_API_KEY);



const express = require("express");
const OpenAI = require("openai");

const app = express();

app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1"
});

app.post("/chat", async (req, res) => {

  const { mensagem } = req.body;

  try {

    const completion = await openai.chat.completions.create({
      model: "openai/gpt-oss-20b:free",
      
      messages: [
        {
          role: "user",
          content: mensagem
        }
      ]
    });

    res.json({
      resposta: completion.choices[0].message.content
    });

  } catch (erro) {

  console.error("ERRO COMPLETO:");
  console.error(erro);

  res.status(500).json({
    erro: erro.message
  });

}

  }

  

)

app.post("/resumir", async (req, res) => {

    const { texto } = req.body;

    console.log("BODY:", req.body);
    console.log("TEXTO:", texto);

    try {

        const completion = await openai.chat.completions.create({
            model: "openai/gpt-oss-20b:free",
            messages: [
                {
                    role: "system",
                    content: "Crie um resumo fiel ao texto enviado. Não altere nomes de eventos, pessoas ou datas."
                },
                {
                    role: "user",
                    content: texto
                }
            ]
        });

        res.json({
            resumo: completion.choices[0].message.content
        });

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: erro.message
        });

    }

});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});