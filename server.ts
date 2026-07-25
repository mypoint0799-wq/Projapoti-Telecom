import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    shop: "PROJAPOTI TELECOM",
    timestamp: new Date().toISOString(),
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Server-side AI Advisor endpoint
app.post("/api/ai-advisor", async (req, res) => {
  try {
    const { userMessage, history = [], currentProducts = [] } = req.body;

    if (!userMessage) {
      return res.status(400).json({ error: "userMessage is required" });
    }

    const productsSummary = currentProducts.slice(0, 10).map((p: any) => 
      `- ${p.title} (${p.brand}): Price BDT ৳${p.price.toLocaleString()} | Specs: ${p.specs?.ram || ''} RAM, ${p.specs?.storage || ''} Storage, ${p.specs?.battery || ''} Battery, ${p.warranty}`
    ).join("\n");

    const systemInstruction = `You are the official AI Mobile Phone & Gadget Advisor for "PROJAPOTI TELECOM", a top mobile phone & accessories shop in Dhaka, Bangladesh.
Your goal is to politely guide mobile buyers in selecting the perfect smartphone, feature phone, or gadget based on their budget (in BDT ৳), camera needs, battery life, gaming specs, or official warranty preferences.

Current Top Products at Projapoti Telecom:
${productsSummary}

Shop Services:
- 100% Original products with Official 1 Year or Seller Warranty.
- Fast 24-hour delivery inside Dhaka (৳80) and 2-3 days nationwide courier (৳150).
- Payment options: Cash on Delivery (COD), bKash, Nagad, Rocket, or Bank Card.
- Zero-interest EMI support available.

Guidelines:
- Give concise, enthusiastic, and accurate mobile advice.
- Compare models if requested (e.g. Redmi Note 13 Pro vs Vivo V30).
- Mention prices in Bangladeshi Taka (৳ BDT).
- If appropriate, use friendly tone and occasional Bangladeshi greeting ("Assalamu Alaikum", "Hello! Welcome to PROJAPOTI TELECOM").
- Format output with bullet points for readability.`;

    const chat = ai.chats.create({
      model: "gemini-3.6-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const response = await chat.sendMessage({ message: userMessage });

    return res.json({
      reply: response.text,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Error in AI Advisor endpoint:", error);
    return res.status(500).json({
      error: "Failed to generate recommendation",
      details: error?.message || "Internal server error",
    });
  }
});

async function startServer() {
  // Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[PROJAPOTI TELECOM] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
