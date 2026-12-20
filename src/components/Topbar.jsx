import React from 'react';
import { Moon, Sun, CalendarDays, SlidersHorizontal, PanelRight } from 'lucide-react';
import { niceDate } from '../utils/work';

export default function Topbar({ today, theme, onToggleTheme, onOpenFilters, onOpenSidebar }) {
  return (
    <header className="topline">
      <div className="topline-left">
        <button className="mobile-toolbar-button sidebar-open-button" aria-label="Open sidebar" onClick={onOpenSidebar}>
          <PanelRight size={17} />
        </button>
        <span>Workspace <i>/</i> All work</span>
      </div>
      <div className="top-actions">
        <span className="today"><CalendarDays size={14} />{niceDate(today)}</span>
        <button className="theme-toggle" aria-label="Toggle dark mode" onClick={onToggleTheme}>
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>
        <button className="mobile-toolbar-button filter-open-button" aria-label="Open filters" onClick={onOpenFilters}>
          <SlidersHorizontal size={17} />
        </button>
      </div>
    </header>
  );
}
