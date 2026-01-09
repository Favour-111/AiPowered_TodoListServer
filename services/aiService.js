import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function askGroq(prompt, model = "llama-3.1-8b-instant") {
  try {
    const response = await groq.chat.completions.create({
      model,
      messages: [{ role: "user", content: prompt }],
    });
    // Groq returns choices[0].message.content
    return response.choices?.[0]?.message?.content || "";
  } catch (err) {
    console.error("Groq API error:", err?.response?.data || err.message || err);
    throw err;
  }
}
