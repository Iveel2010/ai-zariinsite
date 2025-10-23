"use client";
import React, { useState } from "react";

interface AiSearchProps {
  onSearchResult?: (result: any) => void;
}

export default function AiSearch({ onSearchResult }: AiSearchProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const r = await fetch("/api/parse-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userInput: input }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Unknown API error");
      setResult(j.parsed);

      // Call the callback function with the result
      if (onSearchResult) {
        onSearchResult(j.parsed);
      }
    } catch (e: any) {
      setError(e.message || String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mb-8 max-w-xl">
      <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
        🤖 AI хайлт
        <span className="text-sm font-normal text-gray-500">
          (Текстээ бичиж "Хайх" товчийг дарна уу)
        </span>
      </h2>

      <div className="flex gap-2 items-center bg-white dark:bg-neutral-900 shadow rounded-2xl p-3 border">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Жишээ: 50 саяд Prius шинэ машин авна"
          className="flex-1 bg-transparent outline-none placeholder:text-gray-400"
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium disabled:opacity-60"
        >
          {loading ? "Өгөгдөл уншиж байна..." : "Хайх"}
        </button>
      </div>

      {error && <div className="mt-2 text-red-500 text-sm">Алдаа: {error}</div>}
      {result && (
        <div className="mt-2 text-green-600 text-sm flex items-center gap-2">
          <span>✅</span>
          <span>Хайлт амжилттай! Шүүлтүүрүүд автоматаар сонгогдлоо.</span>
        </div>
      )}
    </section>
  );
}
