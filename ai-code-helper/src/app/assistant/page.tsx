"use client";

import { FormEvent, useState } from "react";
import ReactMarkdown from "react-markdown";

export default function AssistantPage() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setAnswer(null);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data: { response?: string; error?: string } = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setAnswer(data.response ?? null);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Request failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto mt-8 p-4">
      <h1 className="text-2xl font-semibold mb-4">AI Assistant</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <textarea
          className="w-full border rounded p-3 h-32"
          placeholder="Ask a coding question..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          required
        />
        <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50">
          {loading ? "Thinking..." : "Submit"}
        </button>
      </form>
      {error && <p className="text-red-600 mt-3">{error}</p>}
      {answer && (
        <div className="mt-6 border rounded p-4 bg-gray-50 dark:bg-gray-900">
          <ReactMarkdown>{answer}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}