import { HumanMessage } from "@langchain/core/messages";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import fs from "fs"
import { llm } from "../services/llm.js";

//load seed knowledge
const rawData = fs.readFileSync(new URL('../data/seed.txt',import.meta.url),'utf-8');

//split into chunks

const splitter = new RecursiveCharacterTextSplitter({chunkSize:300,chunkOverlap:50})
const docs = await splitter.createDocuments([rawData]);

export async function handleHealthQuery(question) {
    
    //build context
    const context = docs.map(d=>d.pageContent).join("\n");

    const prompt =`
     You are a helpful AI assistant for health questions.

Instructions:
- Always answer using the context below.
- If the user's question is **not related to health, medical advice, diet, lifestyle, diseases, symptoms, or health products**, reply exactly:
"I can answer only health-related queries."
- Never make up answers outside the context.
- Keep your responses clear and concise.

Context:${context}

Qusetion:${question}
    `;

    const response = await llm.invoke([new HumanMessage(prompt)]);
    return response.content;
}