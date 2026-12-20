import React, { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import PageHeader from './components/PageHeader';
import FilterPanel from './components/FilterPanel';
import WorkTable from './components/WorkTable';
import Pagination from './components/Pagination';
import { filterWorkItems, getClients, getOverdueCount } from './utils/work';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('workspace-theme') || 'light');
  const [source, setSource] = useState(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [priority, setPriority] = useState('all');
  const [client, setClient] = useState('all');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [preset, setPreset] = useState('');
  const [sort, setSort] = useState('due');
  const [mode, setMode] = useState('normal');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('workspace-theme', theme);
  }, [theme]);

  useEffect(() => {
    fetch('/data/work-items.json')
      .then(response => { if (!response.ok) throw new Error('Missing data'); return response.json(); })
      .then(setSource)
      .catch(() => setError('Could not load work items. Check that work-items.json is inside public/data/.'));
  }, []);

  useEffect(() => {
    const closeOnEscape = event => {
      if (event.key === 'Escape') { setMobileFiltersOpen(false); setMobileSidebarOpen(false); }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const today = source?.today || '2026-11-20';
  const originalItems = source?.items || [];
  const items = useMemo(() => {
    if (mode === 'empty') return [];
    if (mode !== 'overloaded') return originalItems;
    return Array.from({ length: 5 }, (_, batch) => originalItems.map(item => ({
      ...item, id: `${item.id}-${batch + 1}`, owners: [...(item.owners || [])]
    }))).flat();
  }, [mode, originalItems]);
  const clients = useMemo(() => getClients(originalItems), [originalItems]);
  const filtered = useMemo(() => filterWorkItems(items, {
    status, priority, client, preset, from, to, search, sort, today
  }), [items, status, priority, client, preset, from, to, search, sort, today]);

  useEffect(() => setPage(1), [search, status, priority, client, from, to, preset, sort, mode, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);
  const hasFilters = Boolean(search || status !== 'all' || priority !== 'all' || client !== 'all' || from || to || preset);
  const reset = () => {
    setSearch(''); setStatus('all'); setPriority('all'); setClient('all');
    setFrom(''); setTo(''); setPreset(''); setSort('due');
  };
  const filterProps = { search, setSearch, sort, setSort, status, setStatus, preset, setPreset,
    priority, setPriority, client, setClient, clients, from, setFrom, to, setTo, hasFilters };

  if (error) return <main className="message"><h2>Workspace data unavailable</h2><p>{error}</p></main>;
  if (!source) return <main className="message">Loading workspace…</main>;

  return (
    <div className="workspace">
      <Sidebar clients={clients} client={client} itemCount={items.length}
        onReset={() => { reset(); setMobileSidebarOpen(false); }}
        onClient={name => { setClient(current => current === name ? 'all' : name); setMobileSidebarOpen(false); }}
        onSection={term => { setSearch(term); setStatus('all'); setClient('all'); setMobileSidebarOpen(false); }}
        mobileOpen={mobileSidebarOpen} onClose={() => setMobileSidebarOpen(false)} />

      {(mobileSidebarOpen || mobileFiltersOpen) && (
        <button className="mobile-backdrop" aria-label="Close open panel"
          onClick={() => { setMobileSidebarOpen(false); setMobileFiltersOpen(false); }} />
      )}

      <main className="main">
        <Topbar today={today} theme={theme}
          onToggleTheme={() => setTheme(value => value === 'light' ? 'dark' : 'light')}
          onOpenFilters={() => { setMobileSidebarOpen(false); setMobileFiltersOpen(true); }}
          onOpenSidebar={() => { setMobileFiltersOpen(false); setMobileSidebarOpen(true); }} />

        <div className={`mobile-filter-drawer ${mobileFiltersOpen ? 'is-open' : ''}`}>
          <div className="mobile-drawer-head"><span>Filter work</span>
            <button aria-label="Close filters" onClick={() => setMobileFiltersOpen(false)}>×</button>
          </div>
          <FilterPanel {...filterProps} onReset={reset} />
          <button className="apply-mobile-filters" onClick={() => setMobileFiltersOpen(false)}>
            Show {filtered.length} results
          </button>
        </div>

        <PageHeader itemCount={items.length} clientCount={clients.length}
          overdueCount={getOverdueCount(items, today)} mode={mode} onModeChange={setMode} />
        <div className="desktop-filter-panel"><FilterPanel {...filterProps} onReset={reset} /></div>
        <WorkTable items={visible} today={today} totalFiltered={filtered.length} sort={sort} />
        <Pagination page={safePage} totalPages={totalPages} pageSize={pageSize}
          totalItems={filtered.length} onPageChange={setPage} onPageSizeChange={setPageSize} />
        <footer className="table-foot">
          <span>Showing {filtered.length ? (safePage - 1) * pageSize + 1 : 0}–{Math.min(safePage * pageSize, filtered.length)} of {filtered.length} filtered · {items.length} total work items</span>
          <span>Workspace snapshot · {today}</span>
        </footer>
      </main>
    </div>
  );
}
