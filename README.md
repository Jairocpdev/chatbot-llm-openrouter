# 🤖 ChatBot LLM API

Uma API REST desenvolvida em **Node.js** utilizando **Express** e **OpenRouter** para interação com modelos de Inteligência Artificial.

O projeto possui três funcionalidades principais:

- 💬 Conversar com uma IA
- 📄 Resumir textos
- 💻 Explicar códigos

Toda a API está documentada utilizando **Swagger/OpenAPI 3.0**.

---

# 🚀 Tecnologias

- Node.js
- Express
- OpenRouter API
- Swagger UI
- Swagger JSDoc
- Dotenv

---

# 📁 Estrutura do Projeto

```
CHATBOT-LLM
│
├── controllers/
│   ├── chatController.js
│   ├── resumirController.js
│   └── explicarCodigoController.js
│
├── docs/
│   └── swagger.js
│
├── prompts/
│   ├── chat.js
│   ├── resumir.js
│   └── explicacao-codigo.js
│
├── routes/
│   ├── chat.js
│   ├── resumir.js
│   └── explicar-codigo.js
│
├── services/
│   └── openrouter.js
│
├── .env
├── package.json
└── index.js
```

---

# ⚙️ Instalação

Clone o projeto

```bash
git clone https://github.com/SEU-USUARIO/chatbot-llm.git
```

Entre na pasta

```bash
cd chatbot-llm
```

Instale as dependências

```bash
npm install
```

Crie um arquivo `.env`

```env
OPENROUTER_API_KEY=sua_chave_aqui
```

Execute a aplicação

```bash
node index.js
```

Servidor iniciado em

```
http://localhost:3000
```

---

# 📚 Documentação

A documentação Swagger pode ser acessada em:

```
http://localhost:3000/api-docs
```

Nela é possível:

- visualizar todos os endpoints
- testar requisições
- visualizar exemplos de Request e Response

---

# 📌 Endpoints

## 💬 POST /chat

Conversa com o modelo de IA.

### Request

```json
{
    "mensagem": "O que é JavaScript?"
}
```

### Response

```json
{
    "resposta": "JavaScript é uma linguagem..."
}
```

---

## 📄 POST /resumir

Gera um resumo do texto enviado.

### Request

```json
{
    "texto": "A Segunda Guerra Mundial..."
}
```

### Response

```json
{
    "resumo": "A Segunda Guerra Mundial foi..."
}
```

---

## 💻 POST /explicar-codigo

Explica um trecho de código.

### Request

```json
{
    "codigo": "for(let i = 0; i < 10; i++){ console.log(i); }"
}
```

### Response

```json
{
    "explicacao": "Esse código utiliza um laço de repetição..."
}
```

---

# 🧠 Funcionalidades

✔ Conversa com IA

✔ Resumo automático de textos

✔ Explicação de códigos

✔ Prompts personalizados para cada funcionalidade

✔ Arquitetura MVC

✔ Documentação Swagger

---

# 📖 Arquitetura

```
Cliente
    │
    ▼
Rotas
    │
    ▼
Controller
    │
    ▼
OpenRouter
    │
    ▼
Modelo LLM
```

---

# 🔐 Variáveis de Ambiente

Crie um arquivo `.env`

```env
OPENROUTER_API_KEY=sua_chave
```

---

# 👨‍💻 Autor: Jairo Andrade

Projeto desenvolvido com Node.js, Express e OpenRouter como prática de desenvolvimento de APIs REST e integração com modelos de Inteligência Artificial.
