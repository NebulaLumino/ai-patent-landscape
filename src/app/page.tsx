"use client";

import { useState } from "react";

export default function PatentLandscape() {
  const [technologyArea, setTechnologyArea] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [keyFeatures, setKeyFeatures] = useState("");
  const [jurisdictions, setJurisdictions] = useState("US, EU, China, Japan");
  const [stage, setStage] = useState("Pre-commercial / R&D");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!technologyArea.trim()) return;
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ technologyArea, productDescription, keyFeatures, jurisdictions, stage }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-indigo-400 text-sm font-medium">⚖️ AI IP Strategy Tool</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Patent Landscape Analysis
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Generate comprehensive patent landscape analyses and freedom-to-operate assessments. Input your technology area and product details for actionable IP strategy insights.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Technology Area <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={technologyArea}
              onChange={(e) => setTechnologyArea(e.target.value)}
              placeholder="e.g., mRNA vaccine delivery systems, Solid-state battery electrodes, Federated learning for healthcare"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Product Description</label>
            <textarea
              value={productDescription}
              onChange={(e) => setProductDescription(e.target.value)}
              placeholder="Describe the product or technology you are developing: e.g., A novel LNP formulation for targeted mRNA delivery to lung tissue..."
              rows={3}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Jurisdictions</label>
              <input
                type="text"
                value={jurisdictions}
                onChange={(e) => setJurisdictions(e.target.value)}
                placeholder="US, EU, China, Japan"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Development Stage</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option>Concept / Ideation</option>
                <option>Pre-commercial / R&D</option>
                <option>Clinical trials / Testing</option>
                <option>Near-commercial launch</option>
                <option>Already launched product</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Key Features</label>
              <input
                type="text"
                value={keyFeatures}
                onChange={(e) => setKeyFeatures(e.target.value)}
                placeholder="e.g., Novel formulation, AI-driven design"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:from-gray-600 disabled:to-gray-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analyzing Patent Landscape...
              </>
            ) : (
              <>
                <span>⚖️</span> Generate Patent Landscape Analysis
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="bg-red-900/20 border border-red-800 rounded-xl p-4 mb-8 text-red-300">
            {error}
          </div>
        )}

        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-200">Patent Landscape Report</h2>
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="text-sm text-gray-400 hover:text-white bg-gray-800 px-3 py-1.5 rounded-lg transition-colors"
              >
                📋 Copy
              </button>
            </div>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}

        <div className="text-center mt-12 text-gray-600 text-sm">
          Built with DeepSeek AI · Next.js 16 · Tailwind CSS · For strategic planning only — consult a qualified patent attorney for legal opinions.
        </div>
      </div>
    </div>
  );
}
