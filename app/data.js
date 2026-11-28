// Default household data for Hearthside Budget.
// One clear job: hold the starter plan, goals and sample transactions
// so the site is fully alive on first load. Nothing here is fetched.

export const CATEGORIES = [
  { id: "housing", name: "Housing", group: "needs", color: "#2f6f5e", note: "Rent or mortgage, taxes, repairs" },
  { id: "food", name: "Food", group: "needs", color: "#5b8c3e", note: "Groceries and household basics" },
  { id: "transport", name: "Transport", group: "needs", color: "#3e6f9e", note: "Car payment, fuel, transit passes" },
  { id: "utilities", name: "Utilities", group: "needs", color: "#7a6fb0", note: "Electric, water, phone, internet" },
  { id: "insurance", name: "Insurance", group: "needs", color: "#4f7d7a", note: "Health, car and home cover" },
  { id: "savings", name: "Savings", group: "savings", color: "#c08a2d", note: "Emergency fund and investing" },
  { id: "fun", name: "Fun and dining", group: "wants", color: "#b45a7a", note: "Meals out, trips, streaming, hobbies" },
  { id: "other", name: "Other", group: "wants", color: "#8a7a5c", note: "Gifts, clothing, pets, everything else" },
];

export function defaultPlan() {
  return {
    income: 5200,
    amounts: {
      housing: 1450,
      food: 620,
      transport: 430,
      utilities: 310,
      insurance: 285,
      savings: 650,
      fun: 380,
      other: 240,
    },
  };
}

export function defaultGoals() {
  return [
    { id: "g1", name: "Emergency cushion", target: 6000, saved: 2450, monthly: 350 },
    { id: "g2", name: "Spring family trip", target: 1800, saved: 600, monthly: 150 },
    { id: "g3", name: "New washing machine", target: 900, saved: 720, monthly: 90 },
  ];
}

export function defaultTransactions() {
  return [
    { id: "t1", date: "Nov 3", label: "Groceries at Fresh Mart", category: "food", amount: 148.2 },
    { id: "t2", date: "Nov 4", label: "Electric bill", category: "utilities", amount: 96.4 },
    { id: "t3", date: "Nov 6", label: "Fuel for the car", category: "transport", amount: 52.0 },
    { id: "t4", date: "Nov 8", label: "Dinner with friends", category: "fun", amount: 64.75 },
    { id: "t5", date: "Nov 11", label: "Weekly groceries", category: "food", amount: 132.1 },
    { id: "t6", date: "Nov 13", label: "Internet bill", category: "utilities", amount: 59.99 },
    { id: "t7", date: "Nov 15", label: "Pharmacy and basics", category: "other", amount: 38.45 },
    { id: "t8", date: "Nov 18", label: "Movie night at home", category: "fun", amount: 18.0 },
    { id: "t9", date: "Nov 21", label: "Car insurance, monthly", category: "insurance", amount: 142.0 },
    { id: "t10", date: "Nov 24", label: "Farmers market run", category: "food", amount: 47.6 },
  ];
}

export const GROUP_LABELS = { needs: "Needs", wants: "Wants", savings: "Savings" };
export const RULE_TARGETS = { needs: 50, wants: 30, savings: 20 };
