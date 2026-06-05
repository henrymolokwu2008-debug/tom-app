import React, { useState, useCallback } from "react";

const AIPrompt: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [aiResponse, setAiResponse] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) throw new Error("Network response was not ok");

      const data = await response.json();
      setAiResponse(data.text);
    } catch (error) {
      console.error("Error generating AI content:", error);
      setAiResponse(
        "Sorry, something went wrong while generating the content.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-prompt-container p-6 bg-white shadow-md rounded-xl max-w-2xl mx-auto mt-10">
      <form onSubmit={handleGenerate}>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          What should the AI write for you?
        </label>
        <textarea
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
          rows={4}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Write a catchy LinkedIn post about AI automation..."
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 font-semibold"
        >
          {loading ? "Thinking..." : "Generate Content"}
        </button>
      </form>

      {aiResponse && (
        <div className="mt-6 p-4 bg-gray-50 border-l-4 border-blue-500 rounded">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-bold text-gray-900">
              Generated Output:
            </h3>
            <button
              onClick={() => setAiResponse("")}
              className="text-xs text-gray-500 hover:text-red-500 transition-colors"
            >
              Clear
            </button>
          </div>
          <p className="text-gray-700 whitespace-pre-wrap">{aiResponse}</p>
        </div>
      )}
    </div>
  );
};

export default AIPrompt;
