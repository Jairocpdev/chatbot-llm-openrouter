const openai = require("../services/openrouter");
const promptResumir = require("../prompts/resumir");

const MODEL = "openai/gpt-oss-20b:free";

exports.resumir = async (req, res) => {

    const { texto } = req.body;

    try {

        const completion = await openai.chat.completions.create({
            model: MODEL,
            messages: [
                {
                    role: "system",
                    content: promptResumir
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

};