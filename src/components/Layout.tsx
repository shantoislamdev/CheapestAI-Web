import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen bg-background text-text-main font-sans selection:bg-accent selection:text-background flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="font-mono font-bold text-xl md:text-xl tracking-tight hover:text-accent transition-colors">Cheapest AI</Link>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <Link to="/docs" className="text-sm font-mono text-text-muted hover:text-text-main transition-colors hidden md:block">
              Documentation
            </Link>
            <div className="flex items-center gap-2 md:gap-3">
              <a
                href="https://gateway.shantoislam.dev/"
                className="text-xs md:text-sm font-mono text-text-main border border-border px-3 py-1.5 md:px-5 md:py-2.5 rounded-full hover:bg-surface transition-colors"
              >
                Log in
              </a>
              <a
                href="https://gateway.shantoislam.dev/"
                className="bg-primary text-primary-text px-3 py-1.5 md:px-5 md:py-2.5 text-xs md:text-sm font-mono font-bold rounded-full hover:opacity-90 transition-opacity"
              >
                Get API Key
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 pt-14 md:pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface py-8 md:py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold tracking-tight">Cheapest AI</span>
          </div>
          
          <div className="flex gap-6 md:gap-8 text-sm font-mono text-text-muted">
            <Link to="/docs" className="hover:text-text-main transition-colors">Docs</Link>
            <Link to="/terms" className="hover:text-text-main transition-colors">Terms</Link>
            <Link to="/privacy" className="hover:text-text-main transition-colors">Privacy</Link>
          </div>
          
          <div className="text-xs font-mono text-text-muted">
            &copy; {new Date().getFullYear()} Cheapest AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
