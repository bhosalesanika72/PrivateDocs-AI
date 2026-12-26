import { useState } from "react";
import { Bot, FileText, Files, LogOut, Menu, Plus, ShieldCheck, X } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

export default function Layout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const name = localStorage.getItem("userName") || "User";

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    setOpen(false);
    navigate("/login", { replace: true });
  };

  const close = () => setOpen(false);

  return (
    <div className="app-shell">
      <aside className={`app-sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <span className="brand-mark"><ShieldCheck size={21} /></span>
          <span>PrivateDocs <small>AI WORKSPACE</small></span>
          <button type="button" className="mobile-close" onClick={close} aria-label="Close navigation"><X size={20} /></button>
        </div>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="app-nav" aria-label="Main navigation">
          <NavLink to="/dashboard" onClick={close}><Files size={18} /> Dashboard</NavLink>
          <NavLink to="/documents" onClick={close}><FileText size={18} /> Documents</NavLink>
          <NavLink to="/upload" onClick={close}><Plus size={18} /> Upload</NavLink>
          <NavLink to="/ai" onClick={close}><Bot size={18} /> AI Assistant</NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="profile-chip"><span className="profile-avatar">{name.charAt(0).toUpperCase()}</span><span className="profile-name">{name}<small>Personal workspace</small></span></div>
          <button className="logout-button" onClick={logout}><LogOut size={17} /> Sign out</button>
        </div>
      </aside>
      {open && <button className="sidebar-backdrop" onClick={close} aria-label="Close navigation" />}
      <div className="app-main">
        <header className="mobile-header">
          <button type="button" className="menu-button" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={21} /></button>
          <span className="mobile-brand"><ShieldCheck size={20} /> PrivateDocs AI</span>
        </header>
        <main className="app-content"><Outlet /></main>
      </div>
    </div>
  );
}
