import dotenv from 'dotenv'
dotenv.config()

import express, { Request, Response, Application } from 'express';
import cors from 'cors'
import { type Finding } from './types';
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });


const app: Application = express();
app.use(cors());
app.use(express.json());


// POST /analyze endpoint
app.post('/analyze', async (req: Request, res: Response) => {
	const { code } = req.body
  console.log('Request received:', req.body)
  

  const prompt = `Analyze the following code for security vulnerabilities. Return ONLY a JSON array with no markdown, no backticks, no explanation outside the JSON. Each object must have: name (string), owasp_category (string or null), severity ("low" | "medium" | "high"), explanation (string, plain English for a junior developer), fix (string).

Code:
${code}`

  const result = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: prompt
    })
    const text = result.text ?? ''

  try {
    const findings: Finding[] = JSON.parse(text)
    res.json({ findings })
  } catch {
    console.error('Failed to parse Gemini response:', text)
    res.json({ findings: [] })
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	// eslint-disable-next-line no-console
	console.log(`Server listening on port ${PORT}`);
});

export default app;