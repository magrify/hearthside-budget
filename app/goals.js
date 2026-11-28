// Savings goals: progress bars and months to goal math.

import { goalProgress, money, monthsToGoal } from "./format.js";

export function renderGoals(state, onChange) {
  const list = document.getElementById("goalList");
  list.innerHTML = "";
  if (state.goals.length === 0) {
    list.innerHTML = `<p class="hint">No goals yet. Add one below, even a small one, so savings have a name.</p>`;
    return;
  }
  for (const goal of state.goals) {
    const months = monthsToGoal(goal);
    const pct = goalProgress(goal);
    const when = months === 0 ? "Reached. Well done." : months === Infinity ? "Add a monthly amount to see a finish date." : `About ${months} month${months === 1 ? "" : "s"} to go at this pace.`;
    const card = document.createElement("article");
    card.className = "goal-card";
    card.innerHTML = `
      <div class="goal-head"><strong>${escapeText(goal.name)}</strong><button type="button" class="ghost small-btn remove-goal">Remove</button></div>
      <div class="bar-track tall"><div class="bar-fill" style="width:${pct}%;background:#c08a2d"></div></div>
      <p class="goal-meta">${money(goal.saved)} of ${money(goal.target)} saved · ${pct.toFixed(0)}% there</p>
      <p class="goal-when">${when}</p>
      <div class="goal-fields">
        <label>Target $<input type="number" min="1" step="10" value="${goal.target}" data-field="target"></label>
        <label>Saved $<input type="number" min="0" step="10" value="${goal.saved}" data-field="saved"></label>
        <label>Per month $<input type="number" min="0" step="5" value="${goal.monthly}" data-field="monthly"></label>
      </div>`;
    for (const input of card.querySelectorAll("input")) {
      input.addEventListener("input", () => onChange(goal.id, input.dataset.field, input.value));
    }
    card.querySelector(".remove-goal").addEventListener("click", () => onChange(goal.id, "remove", ""));
    list.appendChild(card);
  }
}

export function escapeText(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}
