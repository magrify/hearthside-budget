// The sample month of transactions: editable rows and a live spent total.

import { escapeText } from "./goals.js";
import { moneyExact } from "./format.js";

export function renderTransactions(state, onAmount, onRemove) {
  const body = document.getElementById("txBody");
  body.innerHTML = "";
  const names = Object.fromEntries(state.categories.map((c) => [c.id, c.name]));
  for (const tx of state.transactions) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${escapeText(tx.date)}</td>
      <td>${escapeText(tx.label)}</td>
      <td>${names[tx.category] || "Other"}</td>
      <td><div class="money-input small"><span>$</span><input type="number" min="0" step="0.01" value="${tx.amount}" aria-label="Amount for ${escapeText(tx.label)}"></div></td>
      <td><button type="button" class="ghost small-btn">Remove</button></td>`;
    tr.querySelector("input").addEventListener("input", (e) => onAmount(tx.id, e.target.value));
    tr.querySelector("button").addEventListener("click", () => onRemove(tx.id));
    body.appendChild(tr);
  }
  const spent = state.transactions.reduce((s, t) => s + t.amount, 0);
  const summary = document.getElementById("txSummary");
  if (state.transactions.length === 0) {
    summary.textContent = "No transactions listed. Add one above, or restore the sample month.";
  } else {
    summary.textContent = `Spent so far in this list: ${moneyExact(spent)} across ${state.transactions.length} transactions. That is money already out, separate from the plan above.`;
  }
}

export function fillCategoryOptions(state) {
  const select = document.getElementById("txCategory");
  select.innerHTML = state.categories.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");
}
