import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { z } from "zod";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";
import { ChatAnthropic } from "@langchain/anthropic";
import { getApplicantAnswers, getQuestion } from "../api/api.js";

dotenv.config();

const app = express();
// allow the Vite dev origin
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));

app.use(express.json());

// Define the schema you want back from the model.
const ApplicantSummarySchema = z.object({
  strengths: z.string(),
  weaknesses: z.string(),
  overall_impression: z.string(),
});

// Choose model by provider
function getModel() {
  const provider = process.env.AI_PROVIDER;
  if (provider === "openai") {
    // Uses OPENAI_API_KEY
    return new ChatOpenAI({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.7,
    });
  }
  if (provider === "anthropic") {
    // Uses ANTHROPIC_API_KEY
    return new ChatAnthropic({
      model: process.env.ANTHROPIC_MODEL || "claude-3-haiku-20240307",
      temperature: 0.7,
    });
  }
  throw new Error(`Unsupported AI provider: ${provider}`);
}

const baseModel = getModel();

// Prompt built the modern way
const prompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You are an HR assistant. Summarize the applicant's interview responses in a structured manner.",
  ],
  [
    "human",
    "Summarize these responses:\n{responses}\nProvide strengths, weaknesses, and overall impression.",
  ],
]);

app.all("/api/applicant-summary/:aid", async (req, res) => {
  try {
    const { aid } = req.params;
    const answers = await getApplicantAnswers(aid); 

    if (!answers || answers.length === 0) {
      return res.status(400).json({ error: "No answers found for this applicant." });
    }

    const applicantQnA = await Promise.all(
      answers.map(async (a) => {
        const q = await getQuestion(a.question_id);
        return {
          question: q.question,
          answer: a.answer
        };
      })
    );

    const responsesText = applicantQnA.map(a => `Q: ${a.question}\nA: ${a.answer}`).join("\n\n");

    // Ask the model to emit exactly the schema (JS object already parsed)
    const modelWithSchema = baseModel.withStructuredOutput(ApplicantSummarySchema, {
      name: "applicant_summary",
      strict: true,
    });

    const chain = prompt.pipe(modelWithSchema);
    const summary = await chain.invoke({ responses: responsesText });

    // Defense-in-depth: validate again
    const parsed = ApplicantSummarySchema.safeParse(summary);
    if (!parsed.success) {
      return res.status(502).json({
        error: "Model returned invalid schema",
        details: parsed.error.flatten(),
      });
    }

    res.json(parsed.data);
  } catch (err) {
    console.error("Error generating summary:", err);
    res.status(500).json({ error: "Failed to generate summary" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
