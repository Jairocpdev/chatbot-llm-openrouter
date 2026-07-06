const openai = require("../services/openrouter");
const promptExplicacaoCodigo = require("../prompts/explicacao-codigo");

const MODEL = "openai/gpt-oss-20b:free";

exports.explicarCodigo = async (req, res) => {

    const { codigo } = req.body;

    try {

        const completion = await openai.chat.completions.create({
            model: MODEL,
            messages: [
                {
                    role: "system",
                    content: promptExplicacaoCodigo
                },
                {
                    role: "user",
                    content: codigo
                }
            ]
        });

        res.json({
            explicacao: completion.choices[0].message.content
        });

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: erro.message
        });

    }

};