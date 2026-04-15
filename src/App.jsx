import { useState } from "react";

export default function App() {
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [descLang, setDescLang] = useState("en");
  const [precLang, setPrecLang] = useState("en");

  const result = {
    disease: "Black Spot",
    confidence: 67.68,
    description:
      "Black Spot is a plant disease that affects leaf health and reduces crop productivity. It spreads in humid conditions.",
    precautions:
      "Use fungicides, remove infected leaves, and avoid overhead watering.",
    urduDescription:
      "بلیک اسپاٹ ایک پودوں کی بیماری ہے جو پتوں کی صحت کو متاثر کرتی ہے اور پیداوار کو کم کرتی ہے۔",
    urduPrecautions:
      "فنگس کش ادویات استعمال کریں، متاثرہ پتے ہٹا دیں اور اوپر سے پانی دینے سے گریز کریں۔",
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setFileName(file.name);
    setFileSize((file.size / 1048576).toFixed(1) + " MB");
    setShowResult(false);
  };

  const handleRemove = () => {
    setPreview(null);
    setFileName("");
    setFileSize("");
    setShowResult(false);
  };

  const TranslateBtn = ({ lang, onToggle }) => (
    <button
      onClick={onToggle}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "5px",
        fontSize: "11px",
        fontWeight: 500,
        padding: "5px 13px",
        borderRadius: "99px",
        background: "#e8f8ed",
        border: "1.5px solid #a8e6b8",
        color: "#2e9447",
        cursor: "pointer",
      }}
    >
      <svg
        width="11"
        height="11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502"
        />
      </svg>
      {lang === "en" ? "Urdu" : "English"}
    </button>
  );

  const LeafSVG = ({ width, style }) => (
    <svg
      style={{ position: "absolute", opacity: 0.12, width, ...style }}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M100 10 C145 10,190 55,190 100 C190 148,148 190,100 190 C52 190,10 148,10 100 C10 55,55 10,100 10Z"
        fill="#4caf67"
      />
      <path
        d="M100 15 Q100 100,100 188"
        stroke="#1a5c2a"
        strokeWidth="2.5"
        fill="none"
      />
      <path
        d="M100 45 Q128 60,150 90"
        stroke="#1a5c2a"
        strokeWidth="1.8"
        fill="none"
      />
      <path
        d="M100 45 Q72 60,50 90"
        stroke="#1a5c2a"
        strokeWidth="1.8"
        fill="none"
      />
      <path
        d="M100 80 Q122 92,140 115"
        stroke="#1a5c2a"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M100 80 Q78 92,60 115"
        stroke="#1a5c2a"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M100 115 Q116 124,128 142"
        stroke="#1a5c2a"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M100 115 Q84 124,72 142"
        stroke="#1a5c2a"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f0faf2",
        padding: "2.5rem 1rem 3rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 480, height: 480, borderRadius: "50%", background: "#d4f5dc", top: -140, left: -160, opacity: 0.7 }} />
        <div style={{ position: "absolute", width: 340, height: 340, borderRadius: "50%", background: "#c8f0d4", bottom: -100, right: -100, opacity: 0.6 }} />
        <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%", background: "#b8ecc8", top: "42%", left: "58%", opacity: 0.35 }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle,#4caf5022 1px,transparent 1px)", backgroundSize: "26px 26px" }} />

        <LeafSVG width={230} style={{ top: 10, right: 20, transform: "rotate(20deg)" }} />
        <LeafSVG width={170} style={{ bottom: 50, left: 15, transform: "rotate(-25deg)" }} />
        <LeafSVG width={95} style={{ top: 220, left: 40, transform: "rotate(12deg)", opacity: 0.08 }} />
        <LeafSVG width={120} style={{ top: "48%", right: 8, transform: "rotate(55deg)", opacity: 0.07 }} />
        <LeafSVG width={75} style={{ bottom: 180, right: 55, transform: "rotate(-18deg)", opacity: 0.08 }} />
        <LeafSVG width={60} style={{ top: "35%", left: 8, transform: "rotate(-40deg)", opacity: 0.07 }} />
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 600 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2.2rem" }}>
          <div style={{ width: 62, height: 62, borderRadius: "50%", background: "#fff", border: "2px solid #5ec97a", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem", fontSize: 26, boxShadow: "0 2px 12px #5ec97a33" }}>
            🌿
          </div>
          <h1 style={{ fontSize: 27, fontWeight: 500, color: "#1a5c2a", marginBottom: "0.35rem" }}>
            Leaf disease detection
          </h1>
          <p style={{ fontSize: 13, color: "#4caf67" }}>
            Upload a leaf image and detect plant diseases instantly
          </p>
        </div>

        {/* Upload Card */}
        <div style={{ background: "#fff", border: "1.5px solid #c8f0d4", borderRadius: 18, padding: "1.5rem", marginBottom: "1.2rem", boxShadow: "0 2px 16px #4caf5014" }}>
          <p style={{ fontSize: 10, fontWeight: 500, color: "#4caf67", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "1rem" }}>
            Upload image
          </p>

          <label style={{ position: "relative", border: "2px dashed #a8e6b8", borderRadius: 14, padding: "2.5rem 1rem", display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer", background: "#f8fdf9", textAlign: "center" }}>
            <div style={{ width: 52, height: 52, background: "#e8f8ed", border: "1.5px solid #a8e6b8", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }}>
              <svg width="22" height="22" fill="none" stroke="#2e9447" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16.5V18a2 2 0 002 2h12a2 2 0 002-2v-1.5M12 3v11m0-11l-3.5 3.5M12 3l3.5 3.5" />
              </svg>
            </div>
            <span style={{ fontSize: 14, fontWeight: 500, color: "#1a5c2a", marginBottom: 5 }}>
              Click to upload or drag and drop
            </span>
            <span style={{ fontSize: 12, color: "#6abf7a" }}>PNG, JPG, WEBP — max 15 MB</span>
            <input type="file" accept="image/*" onChange={handleImageChange} style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer" }} />
          </label>

          {preview && (
            <div style={{ marginTop: "1.1rem", display: "flex", alignItems: "center", gap: 12, background: "#f4fcf6", border: "1.5px solid #c8f0d4", borderRadius: 12, padding: 12 }}>
              <img src={preview} alt="preview" style={{ width: 62, height: 62, borderRadius: 9, objectFit: "cover", border: "2px solid #a8e6b8", flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: "#1a5c2a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{fileName}</p>
                <p style={{ fontSize: 11, color: "#6abf7a", marginTop: 2 }}>{fileSize}</p>
              </div>
              <button onClick={handleRemove} style={{ background: "none", border: "none", cursor: "pointer", color: "#a8e6b8", fontSize: 20, lineHeight: 1 }}>✕</button>
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: "1.25rem" }}>
            <button
              onClick={handleRemove}
              style={{ fontSize: 13, fontWeight: 500, padding: "9px 22px", borderRadius: 99, cursor: "pointer", background: "#fff", color: "#2e9447", border: "1.5px solid #a8e6b8" }}
            >
              Clear
            </button>
            <button
              disabled={!preview}
              onClick={() => setShowResult(true)}
              style={{ fontSize: 13, fontWeight: 500, padding: "9px 22px", borderRadius: 99, cursor: preview ? "pointer" : "not-allowed", background: "#2e9447", color: "#fff", border: "1.5px solid #2e9447", display: "flex", alignItems: "center", gap: 8, opacity: preview ? 1 : 0.35 }}
            >
              <svg width="15" height="15" fill="none" stroke="#a8f0bc" strokeWidth={1.5} viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" /><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
              </svg>
              Analyze leaf
            </button>
          </div>
        </div>

        {/* Result Card */}
        {showResult && (
          <div style={{ background: "#fff", border: "1.5px solid #c8f0d4", borderRadius: 18, padding: "1.5rem", boxShadow: "0 2px 16px #4caf5014" }}>

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1.25rem" }}>
              <div style={{ width: 9, height: 9, background: "#2e9447", borderRadius: "50%", border: "2px solid #5ec97a" }} />
              <span style={{ fontSize: 10, fontWeight: 500, color: "#2e9447", textTransform: "uppercase", letterSpacing: "0.12em" }}>Analysis result</span>
            </div>

            {/* Metrics */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: "1.25rem" }}>
              <div style={{ background: "#f4fcf6", border: "1.5px solid #c8f0d4", borderRadius: 12, padding: 14 }}>
                <p style={{ fontSize: 10, color: "#6abf7a", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 9 }}>Disease detected</p>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#e0f7e8", color: "#1a5c2a", fontSize: 12, fontWeight: 500, padding: "5px 13px", borderRadius: 99, border: "1.5px solid #a8e6b8" }}>
                  <span style={{ width: 6, height: 6, background: "#2e9447", borderRadius: "50%" }} />
                  {result.disease}
                </span>
              </div>
              <div style={{ background: "#f4fcf6", border: "1.5px solid #c8f0d4", borderRadius: 12, padding: 14 }}>
                <p style={{ fontSize: 10, color: "#6abf7a", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 9 }}>Confidence score</p>
                <p style={{ fontSize: 23, fontWeight: 500, color: "#1a5c2a", letterSpacing: "-0.5px" }}>{result.confidence}%</p>
                <div style={{ width: "100%", height: 6, background: "#d4f5dc", borderRadius: 99, marginTop: 9, overflow: "hidden" }}>
                  <div style={{ width: `${result.confidence}%`, height: "100%", background: "#2e9447", borderRadius: 99 }} />
                </div>
              </div>
            </div>

            {/* Description */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 9 }}>
              <span style={{ fontSize: 10, fontWeight: 500, color: "#4caf67", textTransform: "uppercase", letterSpacing: "0.12em" }}>Description</span>
              <TranslateBtn lang={descLang} onToggle={() => setDescLang(descLang === "en" ? "ur" : "en")} />
            </div>
            <div
              style={{ background: "#f8fdf9", border: "1.5px solid #d4f5dc", borderRadius: 11, padding: 14, fontSize: descLang === "ur" ? 15 : 13, color: "#2a6b3a", lineHeight: descLang === "ur" ? 1.95 : 1.75, marginBottom: "1rem", direction: descLang === "ur" ? "rtl" : "ltr" }}
            >
              {descLang === "en" ? result.description : result.urduDescription}
            </div>

            {/* Precautions */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 9 }}>
              <span style={{ fontSize: 10, fontWeight: 500, color: "#4caf67", textTransform: "uppercase", letterSpacing: "0.12em" }}>Precautions</span>
              <TranslateBtn lang={precLang} onToggle={() => setPrecLang(precLang === "en" ? "ur" : "en")} />
            </div>
            <div
              style={{ background: "#f8fdf9", border: "1.5px solid #d4f5dc", borderRadius: 11, padding: 14, fontSize: precLang === "ur" ? 15 : 13, color: "#2a6b3a", lineHeight: precLang === "ur" ? 1.95 : 1.75, direction: precLang === "ur" ? "rtl" : "ltr" }}
            >
              {precLang === "en" ? result.precautions : result.urduPrecautions}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}