import { useRef, useState } from "react";
import { CheckCircle2, FileText, UploadCloud } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { uploadDocument } from "./api";

export default function Upload() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const selectFile = (selected) => {
    setMessage("");
    setError("");
    if (!selected) return;
    if (selected.type !== "application/pdf" && !selected.name.toLowerCase().endsWith(".pdf")) {
      setFile(null);
      setError("Only PDF files are supported. Please choose a PDF.");
      return;
    }
    setFile(selected);
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    if (!file) {
      setError("Choose a PDF before uploading.");
      return;
    }
    setLoading(true);
    try {
      await uploadDocument(file);
      setMessage("Your PDF is uploaded. Opening your documents...");
      setFile(null);
      window.setTimeout(() => navigate("/documents"), 800);
    } catch (err) {
      setError(err.message || "Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="content-page">
      <header className="page-heading-row">
        <div>
          <p className="eyebrow">ADD TO YOUR LIBRARY</p>
          <h1>Upload a document</h1>
          <p className="page-description">Choose a PDF to add it to your private workspace.</p>
        </div>
      </header>

      <form className="upload-container" onSubmit={submit}>
        <label
          className={`dropzone ${dragging ? "dragging" : ""} ${file ? "has-file" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            selectFile(e.dataTransfer.files?.[0]);
          }}
        >
          <input ref={inputRef} type="file" accept="application/pdf,.pdf" onChange={(e) => selectFile(e.target.files?.[0])} />
          <span className="dropzone-icon">{file ? <FileText size={28} /> : <UploadCloud size={29} />}</span>
          <strong>{file ? file.name : "Drop your PDF here"}</strong>
          <span>{file ? "Ready to upload" : "or click to browse your files"}</span>
          {!file && <span className="file-format">PDF files only</span>}
        </label>

        {message && <div className="inline-notice success-notice"><CheckCircle2 size={17} />{message}</div>}
        {error && <div className="inline-notice error-notice">{error}</div>}

        <button className="primary-button action-button upload-submit" type="submit" disabled={loading}>
          <UploadCloud size={18} /> {loading ? "Uploading..." : "Upload PDF"}
        </button>
      </form>
    </section>
  );
}
