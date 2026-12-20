export const STATUS = [
  ["all", "All work"],
  ["todo", "To do"],
  ["in_progress", "In progress"],
  ["client_review", "Client review"],
  ["blocked", "Blocked"],
  ["done", "Done"],
];
export const PRIORITIES = ["all", "urgent", "high", "normal", "low"];
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
export const statusLabel = (v) => STATUS.find((x) => x[0] === v)?.[1] || v;
export const niceDate = (v) => {
  if (!v) return "—";
  const [, m, d] = v.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}`;
};
export const titleCase = (v) => (v ? v[0].toUpperCase() + v.slice(1) : "");
export const getClients = (items) =>
  [...new Set(items.map((x) => x.client).filter(Boolean))].sort();
export const getOverdueCount = (items, today) =>
  items.filter((x) => x.status !== "done" && x.due < today).length;
export function filterWorkItems(items, f) {
  let r = [...items];
  if (f.status !== "all") r = r.filter((x) => x.status === f.status);
  if (f.priority !== "all") r = r.filter((x) => x.priority === f.priority);
  if (f.client !== "all") r = r.filter((x) => x.client === f.client);
  if (f.preset === "overdue")
    r = r.filter((x) => x.status !== "done" && x.due < f.today);
  if (f.preset === "today")
    r = r.filter((x) => x.due === f.today && x.status !== "done");
  if (["week", "next7"].includes(f.preset)) {
    let d = new Date(`${f.today}T00:00:00`);
    d.setDate(d.getDate() + 7);
    let end = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    r = r.filter(
      (x) =>
        x.due >= f.today &&
        x.due <= end &&
        (f.preset !== "next7" || x.status !== "done"),
    );
  }
  if (f.from) r = r.filter((x) => x.due >= f.from);
  if (f.to) r = r.filter((x) => x.due <= f.to);
  let q = f.search.trim().toLowerCase();
  if (q)
    r = r.filter((x) =>
      [x.id, x.title, x.client, x.brand, x.type, ...(x.owners || [])]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  let w = { urgent: 0, high: 1, normal: 2, low: 3 };
  r.sort((a, b) =>
    f.sort === "priority"
      ? (w[a.priority] ?? 9) - (w[b.priority] ?? 9) ||
        a.due.localeCompare(b.due)
      : f.sort === "client"
        ? (a.client || "").localeCompare(b.client || "")
        : f.sort === "latest"
          ? b.due.localeCompare(a.due)
          : a.due.localeCompare(b.due),
  );
  return r;
}
