
import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const GEMINI_MODEL = "gemini-3.5-flash-lite";

const GEMINI_INTERACTIONS_URL =
  "https://generativelanguage.googleapis.com/v1beta/interactions";

app.post("/api/ai-insights", async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return res.status(503).json({
      error: "Gemini API key is missing. Add it to your .env file."
    });
  }

  const students = Array.isArray(req.body.students)
    ? req.body.students
    : [];

  if (!students.length) {
    return res.status(400).json({
      error: "Add at least one student before generating insights."
    });
  }

  // Prepare student data
  const safeStudents = students.slice(0, 100).map((student, index) => ({
    student: `Student ${index + 1}`,
    course: String(student.course || "Not specified"),
    attendance: Number(student.attendance) || 0,
    marks: Number(student.marks) || 0
  }));

  const prompt = `
You are an AI-powered Student Performance Assistant.

Analyze the following student information:

${JSON.stringify(safeStudents, null, 2)}

Generate a student performance report with these sections:

1. Overall Performance
   - Summarize the academic performance.
   - Identify general attendance patterns.

2. Students Needing Attention
   - Identify students with attendance below 75%.
   - Identify students with marks below 60%.
   - Explain why they may need additional support.

3. Improvement Suggestions
   - Give practical suggestions for improving performance.
   - Recommend ways to improve attendance and learning.

4. Teacher Recommendations
   - Provide three actionable recommendations.

IMPORTANT:
- Be supportive and encouraging.
- Do not shame or negatively label students.
- Do not make definitive judgments.
- Treat these observations as indicators, not diagnoses.
- Use clear headings and bullet points.
- Keep the report concise and professional.
`;

  try {
    const response = await fetch(GEMINI_INTERACTIONS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        model: GEMINI_MODEL,
        store: false,
        input: prompt
      })
    });

    const result = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error:
          result.error?.message ||
          `Gemini API request failed (${response.status}).`
      });
    }

    // Extract generated text
    const modelOutput = (result.steps || [])
      .filter(step => step.type === "model_output")
      .flatMap(step => step.content || [])
      .filter(part => part.type === "text")
      .map(part => part.text || "")
      .join("")
      .trim();

    const insight = (result.output_text || modelOutput).trim();

    if (!insight) {
      return res.status(502).json({
        error: "Gemini returned an empty response. Please try again."
      });
    }

    return res.json({ insight });

  } catch (error) {
    console.error("Gemini AI error:", error);

    return res.status(500).json({
      error: "Could not connect to Gemini AI service."
    });
  }
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Student Manager AI server running on port ${port}`);
});
