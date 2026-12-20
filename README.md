# Frontend assignment: "What do I do first?"

This repo is a working copy of one screen from a production studio's work tracker: **All work**, a list of 50 jobs across 5 clients. Every item has the same visual weight, so the late and blocked work hides among the rest.

![The starting screen](docs/starting-screen.png)

All names, clients and brands in this repo are made up.

## Your task

**1. Decide what matters (in your notes).** Write down the 3 questions a person opening this screen at 10 am most wants answered.

**2. Redesign the screen so each of those questions can be answered in under 5 seconds.** You may remove, group, hide behind a click, or reorder anything. You may not drop information the person needs.

**3. Build it here.** Change this page in place: HTML/CSS/JS, or move it to React or any framework you like. It must:

- work on a laptop screen and a phone screen, in light and dark themes
- read the real data from `data/` (filters must work on the data, not on a hard-coded mockup)
- show three states: normal, empty (no data), and overloaded (5x the normal data)

**Time:** about 5 hours in total. Take up to 5 days.

**AI tools are allowed.** Add a short note on how you used them.

## Run it

No install needed. From this folder:

```bash
npm install
npm run dev || python3 -m http.server 8000
# or: npx serve .
```

Then open http://localhost:8000. (Opening `index.html` directly won't load the data, because browsers block `fetch` from `file://`.)

## The data

- `data/work-items.json`: `today` (treat this as the current date) and the 50 `items`. Each has `id`, `title`, `client`, `brand`, `type`, `status` (`todo`, `in_progress`, `client_review`, `blocked`, `done`), `priority` (`low`, `normal`, `high`, `urgent`), `owners` (initials) and `due` (YYYY-MM-DD).
- `data/people-and-clients.json`: who the initials belong to, and each client's brands.

You may add fields if your design needs them; say which and why.

## How to submit

1. Click **Use this template** (or fork) to make your own copy, and work there. Please don't open pull requests against this repo.
2. Commit as you go: we read your commit history to see how the design changed.
3. Deploy it (Vercel, Netlify or GitHub Pages) and send us:
   - the link to your repo
   - the live link
   - a short note (max 1 page): your 3 questions, and what you removed, grouped and moved, and why.

## What we look at

- **Clarity and hierarchy:** the 3 questions are answerable at a glance; late work is obvious without reading.
- **What you cut or grouped, and why:** clear reasons tied to what the person needs.
- **Built page quality:** the live link works on phone and laptop, with real data and both themes.
- **States and real data:** empty and overloaded states handled well.
- **Consistency:** the same spacing, type sizes and colours throughout.

## Implementation notes

### The three questions

1. **What is overdue or needs immediate attention?** The page header shows the overdue count at a glance, overdue items are red in the Due column, and the due-date filters include an Overdue view.
2. **What is due today or this week?** The Due filter presets provide Today, This week, and Next 7 days views, while due-date sorting keeps the nearest deadlines first.
3. **Who owns what, and is work blocked or waiting on review?** The table keeps owners and status visible together, and the status tabs allow direct filtering for blocked, in-review, in-progress, to-do, or done work.

### Redesign decisions

- Added an immediate snapshot to the All work header: item count, client count, and overdue count.
- Kept all required work-item fields, but moved time-sensitive and workflow information into the first visual decisions: due-date sorting, overdue highlighting, status tabs, and priority filtering.
- Grouped related controls in a persistent filter panel on desktop and a slide-out drawer on mobile.
- Replaced a single undifferentiated list with clear status and priority labels, and used overdue red plus done-state de-emphasis without removing any records.
- Added a mobile sidebar, filter drawer, horizontal table scrolling, and light/dark themes so the same information remains accessible on small screens.
- Added Normal, Empty, and 5x Overloaded view states. Empty and overloaded states use the real work-item data and pagination rather than separate mock layouts.

### Data and fields

The page reads `public/data/work-items.json` for the 50 work items and snapshot date. No additional fields were needed. The implementation also uses the existing `public/data/people-and-clients.json` only when client/owner references are resolved by the UI.

### AI tool note

AI assistance was used to inspect the starting page.
