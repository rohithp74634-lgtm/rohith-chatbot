export default function ModelSelector({ value, onChange }) {
  return (
    <label className="model-selector">
      <span>Model</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="gemini">Gemini 3.5 Flash-Lite</option>
        <option value="groq">Groq GPT-OSS 20B</option>
      </select>
    </label>
  );
}