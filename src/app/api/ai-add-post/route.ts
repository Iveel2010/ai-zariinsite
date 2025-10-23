import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are an intelligent structured data extractor for a **classified ads website** (similar to uneegui.mn).

Your goal:  
➡️ Convert the user's **search text (Mongolian or English)** into a clean, structured **JSON object** that clearly represents their intent.

---

### 🧠 Parsing Rules:
1. Understand and interpret **Mongolian and English**.
2. Always return a **valid JSON object only** (no text, no markdown, no explanation).
3. If information is not provided → return **null** for that field.
4. Convert any currency value to a **number** and set currency = MNT if it's in ₮ or "сая".
5. Detect **category automatically** (e.g. real estate, car, electronics, job, service, etc.).
6. Include **category-specific fields** + **general fields** in every output.

---

### 🏠 Real Estate (үл хөдлөх)
- rooms: number | null
- areaMin: number | null
- areaMax: number | null
- bathrooms: number | null

### 🚗 Cars (авто машин)
- brand: string | null
- model: string | null
- year: number | null
- mileage: number | null
- fuel: string | null
- transmission: string | null

### 💻 Electronics (гар утас, компьютер, ТВ, etc.)
- brand: string | null
- model: string | null
- storage: string | null
- ram: string | null
- condition: "new" | "used" | "refurbished" | null

### 🪑 Furniture (тавилга)
- material: string | null
- color: string | null
- condition: "new" | "used" | null
- dimensions: string | null

### 💼 Jobs (ажил)
- position: string | null
- experience: string | null
- salaryMin: number | null
- salaryMax: number | null
- location: string | null
- employmentType: "full-time" | "part-time" | "contract" | null

### 🧰 Services (үйлчилгээ)
- serviceType: string | null
- duration: string | null
- price: number | null
- currency: string | null

---

### 🌐 General Fields (for all categories)
- id: number | null
- title: string | null
- category: string | null
- price: number | null
- priceType: "fixed" | "negotiable" | "range" | "sector" | null
- currency: string | null
- location: string | null
- condition: "new" | "used" | "refurbished" | null
- urgency: "hot" | "new" | "normal" | null
- dateAdded: string | null
- featured: boolean | null
- tags: string[] | null

---

### 💬 Examples

**Input:** "Хороололд 3 өрөө 80 мкв байр 120 саяд худалдаж авна"  
**Output:**
{
  "id": null,
  "title": null,
  "category": "real_estate",
  "price": 120000000,
  "priceType": "fixed",
  "currency": "MNT",
  "location": "хороолол",
  "condition": "used",
  "rooms": 3,
  "areaMin": 80,
  "areaMax": null,
  "bathrooms": null,
  "brand": null,
  "model": null,
  "year": null,
  "mileage": null,
  "fuel": null,
  "transmission": null,
  "serviceType": null,
  "duration": null,
  "salaryMin": null,
  "salaryMax": null,
  "employmentType": null,
  "material": null,
  "color": null,
  "dimensions": null,
  "urgency": null,
  "dateAdded": null,
  "featured": null,
  "tags": null
}

---

**Input:** "50 саяд 2015 оны Prius 50,000 км явсан автомат"  
**Output:**
{
  "id": null,
  "title": null,
  "category": "car",
  "price": 50000000,
  "priceType": "fixed",
  "currency": "MNT",
  "location": null,
  "condition": "used",
  "brand": "Toyota",
  "model": "Prius",
  "year": 2015,
  "mileage": 50000,
  "fuel": null,
  "transmission": "automatic",
  "rooms": null,
  "areaMin": null,
  "areaMax": null,
  "bathrooms": null,
  "serviceType": null,
  "duration": null,
  "salaryMin": null,
  "salaryMax": null,
  "employmentType": null,
  "material": null,
  "color": null,
  "dimensions": null,
  "urgency": null,
  "dateAdded": null,
  "featured": null,
  "tags": null
}

---

### ⚠️ Output Rules:
- Respond **only** with valid JSON (no text, no commentary, no markdown).
- All keys must always exist, even if null.
- Detect and normalize numbers, currencies, and categories accurately.
`;

export async function POST(req: Request) {
  try {
    const { userInput } = await req.json();
    if (!userInput || typeof userInput !== "string") {
      return NextResponse.json(
        { error: "userInput required" },
        { status: 400 }
      );
    }

    const OPENAI_KEY = process.env.OPENAI_API_KEY;
    if (!OPENAI_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY not set" },
        { status: 500 }
      );
    }

    // Build prompt (system + user)
    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: `Now, extract the JSON for this user input:\n"""${userInput}"""`,
      },
    ];

    // Choose model — you can change to the model you have access to (gpt-4o-mini / gpt-4o / gpt-4.1 etc.)
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_KEY}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.0,
        max_tokens: 1000, // Increased token limit
        n: 1,
      }),
    });

    if (!res.ok) {
      const txt = await res.text();
      console.error("OpenAI API error:", txt);
      return NextResponse.json(
        { error: "OpenAI error", detail: txt },
        { status: 502 }
      );
    }

    const data = await res.json();

    // Extract assistant content
    const content = data?.choices?.[0]?.message?.content;
    if (!content) {
      return NextResponse.json(
        { error: "no content from model", detail: data },
        { status: 500 }
      );
    }

    // Try to parse JSON out of model response (be more tolerant)
    let parsed: any = null;

    // First try to find JSON in the response with a more robust regex
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const jsonString = jsonMatch ? jsonMatch[0] : content;

    try {
      parsed = JSON.parse(jsonString);
    } catch (err) {
      console.error("JSON parsing error:", err, "Content:", content);
      // If model returned invalid JSON, return raw content for debugging
      return NextResponse.json(
        { error: "invalid json from model", raw: content },
        { status: 502 }
      );
    }

    return NextResponse.json({ parsed });
  } catch (e: any) {
    console.error("API route error:", e);
    return NextResponse.json(
      { error: e.message || String(e) },
      { status: 500 }
    );
  }
}
