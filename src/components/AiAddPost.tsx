"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AiAddPost() {
  const [text, setText] = useState("");
  const [formData, setFormData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai-add-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      setFormData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <h2 className="text-2xl font-semibold">🤖 AI-туслах зар нэмэлт</h2>
      <p className="text-gray-600">
        Зарын мэдээллээ бичихэд AI автоматаар талбаруудыг бөглөнө.
      </p>

      <Textarea
        placeholder="Жишээ нь: Prius 30 зарна, 2015 оны, сайн явдаг, 25 сая төгрөг..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="min-h-[100px]"
      />

      <Button onClick={handleGenerate} disabled={loading}>
        {loading ? "AI анализ хийж байна..." : "AI-р бөглүүлэх"}
      </Button>

      {formData && (
        <div className="mt-6 p-4 border rounded-lg space-y-2">
          <h3 className="text-xl font-medium">📝 Бөглөгдсөн зар:</h3>
          {Object.entries(formData).map(([key, value]) => (
            <div key={key} className="flex justify-between border-b py-1">
              <span className="font-medium capitalize">{key}</span>
              <span>{String(value)}</span>
            </div>
          ))}
          <Button className="w-full mt-4">Зар оруулах</Button>
        </div>
      )}
    </div>
  );
}
