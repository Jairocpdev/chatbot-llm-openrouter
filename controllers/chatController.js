const openai = require("../services/openrouter");
const promptChat = require("../prompts/chat");

const MODEL = "openai/gpt-oss-20b:free";

exports.chat = async (req, res) => {

    const { mensagem } = req.body;

    try {

        const completion = await openai.chat.completions.create({
            model: MODEL,
            messages: [
                {
                    role: "system",
                    content: promptChat
                },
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

        console.error(erro);

        res.status(500).json({
            erro: erro.message
        });
    }
};