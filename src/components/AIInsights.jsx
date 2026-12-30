import { useState } from "react";
import { Sparkles, WandSparkles, LoaderCircle, AlertCircle } from "lucide-react";
import { useStudents } from "../context/StudentContext";

export default function AIInsights() {
  const { students } = useStudents();
  const [insight, setInsight] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateInsight = async () => {
    setLoading(true);
    setError("");
    setInsight("");
    try {
      const response = await fetch("/api/ai-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          students: students.map(({ name, course, attendance, marks }) => ({ name, course, attendance, marks }))
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to generate insights.");
      setInsight(data.insight);
    } catch (err) {
      setError(err.message.includes("Failed to fetch")
        ? "AI server is not running. Start it with `npm run server` in another terminal."
        : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="ai-panel">
      <div className="ai-panel-icon"><Sparkles size={20} /></div>
      <div className="ai-copy">
        <span className="eyebrow">AI STUDENT SUPPORT</span>
        <h3>Find opportunities to help students grow</h3>
        <p>Generate a short overview of attendance and marks, with practical support suggestions.</p>
        {insight && <div className="ai-result">{insight}</div>}
        {error && <div className="ai-error"><AlertCircle size={16} />{error}</div>}
      </div>
      <button className="button button-ai" onClick={generateInsight} disabled={loading || students.length === 0}>
        {loading ? <LoaderCircle className="spin" size={17} /> : <WandSparkles size={17} />}
        {loading ? "Analyzing..." : "Generate insights"}
      </button>
    </section>
  );
}
