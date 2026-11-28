// Charts drawn as inline SVG from the live plan. No library, no images.

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function arcPath(cx, cy, rOuter, rInner, start, end) {
  const [x1, y1] = polar(cx, cy, rOuter, start);
  const [x2, y2] = polar(cx, cy, rOuter, end);
  const [x3, y3] = polar(cx, cy, rInner, end);
  const [x4, y4] = polar(cx, cy, rInner, start);
  const large = end - start > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 ${large} 0 ${x4} ${y4} Z`;
}

export function donutChart(categories, amounts, formatMoney) {
  const total = categories.reduce((s, c) => s + (amounts[c.id] || 0), 0);
  if (total <= 0) return `<p class="hint">Add an amount to see the chart.</p>`;
  let angle = 0;
  const slices = [];
  const legend = [];
  for (const c of categories) {
    const v = amounts[c.id] || 0;
    if (v <= 0) continue;
    const sweep = (v / total) * 360;
    const end = Math.min(360, angle + sweep - 0.6);
    slices.push(`<path d="${arcPath(110, 110, 96, 58, angle, end)}" fill="${c.color}"><title>${c.name}: ${formatMoney(v)}</title></path>`);
    angle += sweep;
    const share = ((v / total) * 100).toFixed(1);
    legend.push(`<li><span class="dot" style="background:${c.color}"></span>${c.name} <strong>${share}%</strong></li>`);
  }
  return `<svg viewBox="0 0 220 220" class="donut" role="img" aria-label="Donut chart of category shares">${slices.join("")}<text x="110" y="104" text-anchor="middle" class="donut-total">${formatMoney(total)}</text><text x="110" y="126" text-anchor="middle" class="donut-label">planned</text></svg><ul class="legend">${legend.join("")}</ul>`;
}

export function barRow(label, value, max, color, text) {
  const width = max > 0 ? Math.max(2, Math.min(100, (value / max) * 100)) : 0;
  return `<div class="bar-row"><span class="bar-label">${label}</span><div class="bar-track"><div class="bar-fill" style="width:${width}%;background:${color}"></div></div><span class="bar-value">${text}</span></div>`;
}

export function ruleBars(groups, income, targets, formatMoney, formatPct) {
  const colors = { needs: "#2f6f5e", wants: "#b45a7a", savings: "#c08a2d" };
  const rows = [];
  for (const key of ["needs", "wants", "savings"]) {
    const value = groups[key] || 0;
    const pct = income > 0 ? (value / income) * 100 : 0;
    rows.push(`<div class="rule-row"><div class="rule-head"><span>${key[0].toUpperCase() + key.slice(1)}</span><span>${formatMoney(value)} · ${formatPct(pct)} <em>guide ${targets[key]}%</em></span></div><div class="bar-track tall"><div class="bar-fill" style="width:${Math.min(100, pct)}%;background:${colors[key]}"></div><span class="guide-mark" style="left:${targets[key]}%"></span></div></div>`);
  }
  return rows.join("");
}

export function incomeBars(income, planned, formatMoney) {
  const max = Math.max(income, planned, 1);
  const left = income - planned;
  const rows = [
    barRow("Income", income, max, "#2f6f5e", formatMoney(income)),
    barRow("Planned", planned, max, planned > income ? "#b03a2e" : "#3e6f9e", formatMoney(planned)),
    barRow("Left to assign", Math.max(0, left), max, "#c08a2d", formatMoney(left)),
  ];
  return rows.join("");
}
