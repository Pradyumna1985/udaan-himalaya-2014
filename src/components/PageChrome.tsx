import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const span = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(span > 0 ? window.scrollY / span : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  return <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />;
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-mark" aria-label="Udaan home">Udaan<span className="brand-dot"> · </span><span className="brand-year">2014</span></Link>
        <nav className="header-links" aria-label="Main navigation">
          <NavLink to="/" end className="header-link">Home</NavLink>
          <NavLink to="/story" className="header-link">The story</NavLink>
          <NavLink to="/gallery" className="header-link">Gallery</NavLink>
        </nav>
        <div className="header-actions"><ThemeToggle /></div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return <footer className="site-footer">Udaan · Himachal Pradesh · November 2014</footer>;
}
