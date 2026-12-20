import React from "react";
export default function PageHeader({
  itemCount,
  clientCount,
  overdueCount,
  mode,
  onModeChange,
}) {
  return (
    <section className="page-head">
      <div>
        <p className="eyebrow">Production</p>
        <h1>All work</h1>
        <p className="subtitle">
          {itemCount} items across {clientCount} clients <span>·</span>{" "}
          {overdueCount} overdue
        </p>
      </div>
      <label className="view-state">
        View state{" "}
        <select value={mode} onChange={(e) => onModeChange(e.target.value)}>
          <option value="normal">Normal</option>
          <option value="empty">Empty</option>
          <option value="overloaded">Overloaded · 5×</option>
        </select>
      </label>
    </section>
  );
}
