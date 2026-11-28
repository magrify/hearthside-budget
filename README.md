# Hearthside Budget

A calm, private household budget planner that runs entirely in the browser. No accounts, no uploads, no network calls: open the page and the month is already planned with sensible sample figures you can edit.

## Quickstart

```
node serve.ts
```

Then open http://localhost:8080 in a browser. For a different port, run `node serve.ts --port 9000`. That is the whole setup. The site is plain static files under `app/`, with no build step and nothing to install. Node 22 or later is all you need, and only for the local server.

## What it does

- Monthly planner: set take home income, then edit amounts for housing, food, transport, utilities, insurance, savings, fun and other spending. Totals, the amount left to assign and each category share update as you type, with quick nudge buttons on every line.
- Balance button: scales the whole plan proportionally so it matches income exactly, with rounding drift fixed on the largest line.
- Overview: a donut chart of category shares drawn in SVG, an income vs planned spending comparison, and a 50/30/20 check that compares needs, wants and savings against the common guideline and explains, in plain words, what to adjust.
- Savings goals: starter goals with progress bars, editable target, saved and monthly amounts, and a live months to goal estimate. Add or remove goals as the household changes.
- Transactions: a sample month of household spending with editable amounts. Add your own lines, remove lines, clear the list or restore the sample month. The spent total feeds the summary cards at the top.
- Guide: six short, practical notes on building a steadier month, from using real take home pay to building a starter emergency cushion.

Everything lives in memory only. Reload the page and the sample plan comes back, which makes it safe to experiment with numbers before committing to them in real life.

## Layout of the code

- `app/index.html` holds the page structure and the section navigation.
- `app/style.css` holds all styling, including the phone layout.
- `app/data.js` holds the categories, the starter plan, the goals and the sample transactions.
- `app/format.js` holds money formatting and the shared math helpers.
- `app/charts.js` draws the donut and bar charts as inline SVG.
- `app/planner.js` renders the category rows, totals and summary cards.
- `app/goals.js` renders the savings goals and their progress.
- `app/transactions.js` renders the spending list.
- `app/main.js` wires the state to the views and handles every control.
- `main.ts` packages the site and its screenshots into an output folder with a dossier file, for handing the project in.
- `screenshots/` holds browser renders of the site, listed in `shots.json`.

## License

MIT, see `LICENSE`.
