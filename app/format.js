// Small money and math helpers shared by every view.

export function money(value) {
  const n = Number.isFinite(value) ? value : 0;
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: n % 1 === 0 ? 0 : 2 });
}

export function moneyExact(value) {
  const n = Number.isFinite(value) ? value : 0;
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function percent(part, whole) {
  if (!whole || whole <= 0) return 0;
  return (part / whole) * 100;
}

export function clampAmount(value) {
  const n = Number.parseFloat(value);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.round(n * 100) / 100;
}

export function monthsToGoal(goal) {
  const remaining = Math.max(0, goal.target - goal.saved);
  if (remaining === 0) return 0;
  if (!goal.monthly || goal.monthly <= 0) return Infinity;
  return Math.ceil(remaining / goal.monthly);
}

export function goalProgress(goal) {
  if (!goal.target || goal.target <= 0) return 0;
  return Math.min(100, (goal.saved / goal.target) * 100);
}
