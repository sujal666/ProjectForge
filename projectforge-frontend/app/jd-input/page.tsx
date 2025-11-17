// frontend/app/jd-input/page.tsx
"use client";
import { useState } from "react";

export default function JDInputPage() {
  const [text, setText] = useState("");
  const [res, setRes] = useState(null);

  async function submit() {
const r = await fetch("http://localhost:8000/jd/analyze", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text }),
});

    const j = await r.json();
    setRes(j);
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Paste JD</h2>
      <textarea rows={8} cols={80} value={text} onChange={e => setText(e.target.value)} />
      <br/>
      <button onClick={submit}>Analyze</button>
      <pre>{JSON.stringify(res, null, 2)}</pre>
    </div>
  );
}
