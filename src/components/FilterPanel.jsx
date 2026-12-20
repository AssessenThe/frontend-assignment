import React from "react";
import { Search, X, ChevronDown, SlidersHorizontal } from "lucide-react";
import { STATUS, PRIORITIES, titleCase } from "../utils/work";
export default function FilterPanel(p) {
  return (
    <section className="filters" aria-label="Work filters">
      <div className="filter-top">
        <label className="search">
          <Search size={16} />
          <input
            value={p.search}
            onChange={(e) => p.setSearch(e.target.value)}
            placeholder="Search work, clients, owners…"
          />
        </label>
        <label className="compact-select">
          <SlidersHorizontal size={14} />
          <select value={p.sort} onChange={(e) => p.setSort(e.target.value)}>
            <option value="due">Due date</option>
            <option value="latest">Latest due</option>
            <option value="priority">Priority</option>
            <option value="client">Client</option>
          </select>
          <ChevronDown size={13} />
        </label>
      </div>
      <div className="filter-line">
        <div className="status-tabs">
          {STATUS.map(([v, l]) => (
            <button
              key={v}
              className={`tab ${p.status === v ? "selected" : ""}`}
              onClick={() => p.setStatus(v)}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-bottom">
        <div className="date-presets">
          <span className="filter-label">DUE</span>
          {[
            ["overdue", "Overdue"],
            ["today", "Today"],
            ["week", "This week"],
            ["next7", "Next 7 days"],
          ].map(([v, l]) => (
            <button
              key={v}
              className={`preset ${p.preset === v ? "selected" : ""}`}
              onClick={() => {
                p.setPreset(p.preset === v ? "" : v);
                p.setFrom("");
                p.setTo("");
              }}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="select-filters">
          <label>
            Priority{" "}
            <select
              value={p.priority}
              onChange={(e) => p.setPriority(e.target.value)}
            >
              {PRIORITIES.map((v) => (
                <option key={v} value={v}>
                  {v === "all" ? "All" : titleCase(v)}
                </option>
              ))}
            </select>
          </label>
          <label>
            Client{" "}
            <select
              value={p.client}
              onChange={(e) => p.setClient(e.target.value)}
            >
              <option value="all">All</option>
              {p.clients.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label>
            From{" "}
            <input
              type="date"
              value={p.from}
              onChange={(e) => {
                p.setFrom(e.target.value);
                p.setPreset("");
              }}
            />
          </label>
          <label>
            To{" "}
            <input
              type="date"
              value={p.to}
              onChange={(e) => {
                p.setTo(e.target.value);
                p.setPreset("");
              }}
            />
          </label>
          {p.hasFilters && (
            <button className="clear" onClick={p.onReset}>
              <X size={13} /> Clear
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
