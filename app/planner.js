// The monthly planner: category rows, totals and the summary cards.

import { GROUP_LABELS } from "./data.js";
import { money, percent } from "./format.js";

export function planTotals(state) {
  let planned = 0;
  const groups = { needs: 0, wants: 0, savings: 0 };
  for (const c of state.categories) {
    const v = state.plan.amounts[c.id] || 0;
    planned += v;
    groups[c.group] += v;
  }
  return { planned, left: state.plan.income - planned, groups };
}

export function renderSummary(state, totals) {
  const el = document.getElementById("summaryCards");
  const spent = state.transactions.reduce((s, t) => s + t.amount, 0);
  const cards = [
    ["Take home income", money(state.plan.income), "per month"],
    ["Planned out", money(totals.planned), `${percent(totals.planned, state.plan.income).toFixed(1)}% of income`],
    ["Left to assign", money(totals.left), totals.left < 0 ? "over plan, trim a line" : "still needs a job"],
    ["Spent in sample month", money(spent), `${state.transactions.length} transactions listed`],
  ];
  el.innerHTML = cards.map(([k, v, s]) => `<div class="card"><span>${k}</span><strong class="${k === "Left to assign" && totals.left < 0 ? "bad" : ""}">${v}</strong><small>${s}</small></div>`).join("");
}

export function renderCategories(state, onChange) {
  const list = document.getElementById("categoryList");
  list.innerHTML = "";
  for (const c of state.categories) {
    const value = state.plan.amounts[c.id] || 0;
    const share = percent(value, state.plan.income);
    const row = document.createElement("div");
    row.className = "cat-row";
    row.innerHTML = `
      <span class="dot big" style="background:${c.color}"></span>
      <div class="cat-info"><strong>${c.name}</strong><small>${GROUP_LABELS[c.group]} · ${c.note}</small></div>
      <div class="cat-controls">
        <button type="button" class="nudge" data-delta="-25" aria-label="Lower ${c.name} by 25">-25</button>
        <div class="money-input small"><span>$</span><input type="number" min="0" step="5" inputmode="decimal" value="${value}" aria-label="${c.name} amount"></div>
        <button type="button" class="nudge" data-delta="25" aria-label="Raise ${c.name} by 25">+25</button>
      </div>
      <span class="cat-share">${share.toFixed(1)}%</span>`;
    const input = row.querySelector("input");
    input.addEventListener("input", () => onChange(c.id, input.value));
    for (const btn of row.querySelectorAll(".nudge")) {
      btn.addEventListener("click", () => {
        const next = Math.max(0, (state.plan.amounts[c.id] || 0) + Number(btn.dataset.delta));
        onChange(c.id, String(next));
      });
    }
    list.appendChild(row);
  }
}

export function balancePlan(state) {
  // Scale every line proportionally so the plan matches income exactly.
  const totals = planTotals(state);
  if (totals.planned <= 0 || state.plan.income <= 0) return false;
  const factor = state.plan.income / totals.planned;
  for (const c of state.categories) {
    state.plan.amounts[c.id] = Math.round((state.plan.amounts[c.id] || 0) * factor);
  }
  // Fix rounding drift on the largest line.
  const after = planTotals(state);
  const drift = state.plan.income - after.planned;
  if (drift !== 0) {
    let largest = state.categories[0];
    for (const c of state.categories) if ((state.plan.amounts[c.id] || 0) > (state.plan.amounts[largest.id] || 0)) largest = c;
    state.plan.amounts[largest.id] = Math.max(0, (state.plan.amounts[largest.id] || 0) + drift);
  }
  return true;
}
