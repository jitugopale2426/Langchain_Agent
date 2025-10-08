# Health AI Chat Agent using LangChain & OpenAI

A simple AI-powered **health question-answering agent** built with **LangChain**, **OpenAI**, and **Node.js**.  
This agent uses a small **seed knowledge base** (`seed.txt`) and answers health-related questions in a retrieval-augmented generation (RAG) style.

---

## 🧱 Features

- Load a **knowledge base** from a text file.
- Split large text into **chunks** for better AI comprehension.
- Answer **user health questions** using OpenAI’s GPT models.
- Simple **Express API** endpoint for chatting.
- Modular structure for **agents, controllers, and services**.

---

## ⚡ Tech Stack

- **Node.js** (ES Modules)
- **Express** (API server)
- **LangChain** (LLM orchestration)
- **OpenAI GPT** (`gpt-4o-mini` / `gpt-3.5-turbo`)
- **FS Module** (file handling)

---

## 📂 Project Structure

```

project/
├─ src/
│  ├─ agents/
│  │   └─ health.agent.js    # RAG agent logic
│  ├─ controllers/
│  │   └─ chat.controller.js # Express route handling
│  ├─ services/
│  │   └─ llm.js             # LLM configuration
│  ├─ data/
│  │   └─ seed.txt           # Health knowledge base
│  └─ routes/
│      └─ chat.routes.js     # API routes
├─ package.json
└─ README.md

````

---

## 🚀 Setup

1. **Clone the repo:**
```bash
git clone https://github.com/yourusername/health-chat-agent.git
cd health-chat-agent
````

2. **Install dependencies:**

```bash
npm install
```

3. **Add OpenAI API Key:**

Create a `.env` file in the root:

```
OPENAI_API_KEY=your_openai_api_key_here
PORT=3000
```

---

## 🔥 Run the Server

```bash
node index.js
```
---

## 💡 Notes

* **Chunking:** Splits large text into manageable pieces so LLM can handle it.
* **RAG-style:** Uses seed knowledge to generate accurate answers.
* **Scalability:** For larger knowledge bases, consider **vector embeddings** and **semantic search**.

---

## 📖 References

* [LangChain Documentation](https://www.langchain.com/docs/)
* [OpenAI GPT Models](https://platform.openai.com/docs/models)
* [Node.js FS Module](https://nodejs.org/api/fs.html)

```

