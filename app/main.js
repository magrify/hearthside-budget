// Hearthside Budget: wiring. Holds the in memory state and re renders
// every view whenever anything changes. No storage, no network.

import { CATEGORIES, RULE_TARGETS, defaultGoals, defaultPlan, defaultTransactions } from "./data.js";
import { clampAmount, money, moneyExact, percent } from "./format.js";
import { donutChart, incomeBars, ruleBars } from "./charts.js";
import { balancePlan, planTotals, renderCategories, renderSummary } from "./planner.js";
import { renderGoals } from "./goals.js";
import { fillCategoryOptions, renderTransactions } from "./transactions.js";

const state = {
  categories: CATEGORIES,
  plan: defaultPlan(),
  goals: defaultGoals(),
  transactions: defaultTransactions(),
};

let goalSeq = 100;
let txSeq = 100;

function renderOverview(totals) {
  document.getElementById("donutChart").innerHTML = donutChart(state.categories, state.plan.amounts, money);
  const pct = (v) => `${v.toFixed(1)}%`;
  document.getElementById("ruleBars").innerHTML = ruleBars(totals.groups, state.plan.income, RULE_TARGETS, money, pct);
  document.getElementById("incomeBars").innerHTML = incomeBars(state.plan.income, totals.planned, money);
  const needsPct = percent(totals.groups.needs, state.plan.income);
  const savePct = percent(totals.groups.savings, state.plan.income);
  let note = "";
  if (totals.planned > state.plan.income) note = "The plan spends more than the income. Trim a wants line or raise savings more slowly until it fits.";
  else if (needsPct > 60) note = "Needs are heavy at " + needsPct.toFixed(0) + "% of income. That is common with high housing costs; keep wants modest and protect a small savings line.";
  else if (savePct >= 20) note = "This plan hits the 20% savings guide. If the month feels livable on paper, it is a strong plan.";
  else note = "Needs look workable. The clearest next step is nudging savings from " + savePct.toFixed(1) + "% toward 20%, a little at a time.";
  document.getElementById("ruleNote").textContent = note;
}

function renderAll() {
  const totals = planTotals(state);
  renderSummary(state, totals);
  renderCategories(state, changeAmount);
  renderOverview(totals);
  renderGoals(state, changeGoal);
  renderTransactions(state, changeTxAmount, removeTx);
}

function changeAmount(id, raw) {
  state.plan.amounts[id] = clampAmount(raw);
  const totals = planTotals(state);
  renderSummary(state, totals);
  renderOverview(totals);
  // Update only the share label and input of the changed row is complex;
  // a full category render would lose focus, so patch shares in place.
  patchShares();
  document.getElementById("plannerStatus").textContent =
    totals.left === 0 ? "Fully assigned. Every dollar has a job." :
    totals.left > 0 ? money(totals.left) + " left to assign." :
    money(-totals.left) + " over income. Trim a line to balance.";
}

function patchShares() {
  const rows = document.querySelectorAll(".cat-row");
  rows.forEach((row, i) => {
    const c = state.categories[i];
    const shareEl = row.querySelector(".cat-share");
    if (shareEl) shareEl.textContent = percent(state.plan.amounts[c.id] || 0, state.plan.income).toFixed(1) + "%";
  });
}

function changeGoal(id, field, raw) {
  if (field === "remove") {
    state.goals = state.goals.filter((g) => g.id !== id);
  } else {
    const goal = state.goals.find((g) => g.id === id);
    if (goal) goal[field] = clampAmount(raw);
  }
  renderGoals(state, changeGoal);
  patchGoalFocus(id, field);
}

function patchGoalFocus(id, field) {
  // Keep typing smooth: after a goal re render, focus returns to the field.
  const idx = state.goals.findIndex((g) => g.id === id);
  if (idx < 0 || !field || field === "remove") return;
  const cards = document.querySelectorAll(".goal-card");
  const input = cards[idx] && cards[idx].querySelector(`input[data-field="${field}"]`);
  if (input) { input.focus(); const v = input.value; input.value = ""; input.value = v; }
}

function changeTxAmount(id, raw) {
  const tx = state.transactions.find((t) => t.id === id);
  if (tx) tx.amount = clampAmount(raw);
  const totals = planTotals(state);
  renderSummary(state, totals);
  const spent = state.transactions.reduce((s, t) => s + t.amount, 0);
  document.getElementById("txSummary").textContent = `Spent so far in this list: ${moneyExact(spent)} across ${state.transactions.length} transactions. That is money already out, separate from the plan above.`;
}

function removeTx(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  renderAll();
}

function init() {
  const income = document.getElementById("incomeInput");
  income.value = state.plan.income;
  income.addEventListener("input", () => {
    state.plan.income = clampAmount(income.value);
    renderAll();
    const el = document.getElementById("incomeInput");
    el.focus();
  });

  document.getElementById("balanceBtn").addEventListener("click", () => {
    if (balancePlan(state)) {
      renderAll();
      document.getElementById("plannerStatus").textContent = "Balanced: the plan now matches income exactly.";
    }
  });
  document.getElementById("resetBtn").addEventListener("click", () => {
    state.plan = defaultPlan();
    document.getElementById("incomeInput").value = state.plan.income;
    renderAll();
    document.getElementById("plannerStatus").textContent = "Sample plan restored.";
  });

  document.getElementById("goalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("goalName").value.trim();
    if (!name) return;
    state.goals.push({
      id: "g" + (++goalSeq),
      name,
      target: clampAmount(document.getElementById("goalTarget").value) || 100,
      saved: clampAmount(document.getElementById("goalSaved").value),
      monthly: clampAmount(document.getElementById("goalMonthly").value),
    });
    e.target.reset();
    document.getElementById("goalSaved").value = 0;
    document.getElementById("goalMonthly").value = 100;
    renderGoals(state, changeGoal);
  });

  document.getElementById("txForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const label = document.getElementById("txLabel").value.trim();
    if (!label) return;
    state.transactions.push({
      id: "t" + (++txSeq),
      date: "Nov 28",
      label,
      category: document.getElementById("txCategory").value,
      amount: clampAmount(document.getElementById("txAmount").value),
    });
    e.target.reset();
    renderAll();
  });
  document.getElementById("clearTxBtn").addEventListener("click", () => { state.transactions = []; renderAll(); });
  document.getElementById("restoreTxBtn").addEventListener("click", () => { state.transactions = defaultTransactions(); renderAll(); });

  fillCategoryOptions(state);
  renderAll();
}

init();
