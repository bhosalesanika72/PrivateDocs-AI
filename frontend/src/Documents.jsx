import { useEffect, useMemo, useState } from "react";
import { FileText, Search, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { deleteDocument, getDocuments } from "./api";

const documentName = (doc) => doc.fileName || doc.filename || doc.name || "Untitled document";

export default function Documents() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getDocuments()
      .then((data) => {
        if (active) setDocuments(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load documents.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const visibleDocuments = useMemo(() => documents
    .filter((doc) => documentName(doc).toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)), [documents, query]);

  const remove = async (doc) => {
    if (!window.confirm(`Delete "${documentName(doc)}"? This action cannot be undone.`)) return;
    setError("");
    setMessage("");
    try {
      await deleteDocument(doc.id);
      setDocuments((items) => items.filter((item) => item.id !== doc.id));
      setMessage("Document deleted.");
    } catch (err) {
      setError(err.message || "Unable to delete document.");
    }
  };

  return (
    <section className="content-page">
      <header className="page-heading-row">
        <div>
          <p className="eyebrow">YOUR LIBRARY</p>
          <h1>Documents</h1>
          <p className="page-description">All your uploaded files, together in one place.</p>
        </div>
        <Link to="/upload" className="primary-button action-button">＋ Upload document</Link>
      </header>

      <div className="documents-toolbar">
        <label className="search-field">
          <Search size={18} />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search documents..." aria-label="Search documents" />
        </label>
        <span className="sort-label">Latest first</span>
      </div>

      {message && <div className="inline-notice success-notice">{message}</div>}
      {error && <div className="inline-notice error-notice">{error}</div>}

      {loading ? (
        <div className="panel-state">Loading your documents...</div>
      ) : visibleDocuments.length ? (
        <div className="documents-grid">
          {visibleDocuments.map((doc) => (
            <article className="document-card" key={doc.id}>
              <span className="file-icon"><FileText size={22} /></span>
              <div className="document-content">
                <h2 title={documentName(doc)}>{documentName(doc)}</h2>
                <p>{doc.createdAt ? new Date(doc.createdAt).toLocaleDateString() : "PDF document"}</p>
              </div>
              <button className="icon-button delete-button" type="button" onClick={() => remove(doc)} aria-label={`Delete ${documentName(doc)}`} title="Delete document">
                <Trash2 size={17} />
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="panel-state friendly-empty">
          <span className="empty-art"><FileText size={24} /></span>
          <h2>{query ? "No matching documents" : "Your library is ready"}</h2>
          <p>{query ? "Try another search term." : "Upload a PDF and it will appear here, ready to explore."}</p>
          {!query && <Link to="/upload" className="primary-button action-button">Upload your first PDF</Link>}
        </div>
      )}
    </section>
  );
}
