import { useEffect, useState } from "react";
import { ArrowRight, Bot, FileText, Files, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { getDocuments } from "./api";

const documentName = (doc) => doc.fileName || doc.filename || doc.name || "Untitled document";

export default function Dashboard() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const name = localStorage.getItem("userName") || "there";

  useEffect(() => {
    let active = true;
    getDocuments()
      .then((data) => {
        if (active) setDocuments(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load your documents.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const recentDocuments = [...documents]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 4);

  return (
    <section className="content-page dashboard-page">
      <header className="welcome-header">
        <div>
          <p className="eyebrow">YOUR PRIVATE WORKSPACE</p>
          <h1>Welcome back, {name}</h1>
          <p className="page-description">Keep your documents organized and get more from them with AI.</p>
        </div>
        <Link to="/upload" className="primary-button action-button"><Plus size={18} /> Upload document</Link>
      </header>

      <div className="stats-row">
        <article className="stat-card">
          <span className="stat-icon"><Files size={20} /></span>
          <div><p>Total documents</p><strong>{loading || error ? "—" : documents.length}</strong></div>
        </article>
        <article className="stat-card">
          <span className="stat-icon violet"><Bot size={20} /></span>
          <div><p>AI assistant</p><strong className="stat-caption">Ready to help</strong></div>
        </article>
      </div>

      <div className="section-heading">
        <div><h2>Quick actions</h2><p>Pick up where you left off.</p></div>
      </div>
      <div className="quick-actions">
        <Link to="/upload" className="action-card">
          <span className="action-icon purple"><Plus size={21} /></span>
          <span><strong>Upload a document</strong><small>Add a PDF to your workspace</small></span>
          <ArrowRight size={18} className="action-arrow" />
        </Link>
        <Link to="/documents" className="action-card">
          <span className="action-icon blue"><FileText size={21} /></span>
          <span><strong>Browse documents</strong><small>Search and manage your files</small></span>
          <ArrowRight size={18} className="action-arrow" />
        </Link>
        <Link to="/ai" className="action-card">
          <span className="action-icon pink"><Bot size={21} /></span>
          <span><strong>Ask your AI assistant</strong><small>Get answers from your PDFs</small></span>
          <ArrowRight size={18} className="action-arrow" />
        </Link>
      </div>

      <section className="recent-section">
        <div className="section-heading">
          <div><h2>Recent documents</h2><p>Your latest additions to the workspace.</p></div>
          <Link to="/documents" className="text-link">View all <ArrowRight size={16} /></Link>
        </div>
        {error && <p className="inline-notice error-notice">{error}</p>}
        {loading ? (
          <div className="panel-state">Loading your documents...</div>
        ) : recentDocuments.length ? (
          <div className="recent-list">
            {recentDocuments.map((doc) => (
              <article className="recent-item" key={doc.id}>
                <span className="file-icon"><FileText size={20} /></span>
                <div className="recent-details"><strong title={documentName(doc)}>{documentName(doc)}</strong><small>{doc.createdAt ? new Date(doc.createdAt).toLocaleDateString() : "PDF document"}</small></div>
                <span className="file-type">PDF</span>
              </article>
            ))}
          </div>
        ) : (
          <div className="panel-state empty-dashboard">
            <span className="empty-art"><FileText size={24} /></span>
            <strong>No documents yet</strong>
            <span>Upload your first PDF to get started.</span>
            <Link to="/upload" className="text-link">Upload a PDF <ArrowRight size={16} /></Link>
          </div>
        )}
      </section>
    </section>
  );
}
