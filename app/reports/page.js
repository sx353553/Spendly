import { connection } from "next/server";
import { getExpenses } from "@/lib/expenses";
import { CATEGORIES } from "@/lib/categories";
import { formatMoney, formatMonth, sum, getMonths } from "@/lib/helpers";

export default async function ReportsPage() {
  await connection();
  const expenses = await getExpenses();
  const months = await getMonths(expenses);

  return (
    <main>
      <h1>Monthly Report</h1>

      {months.map((month, index) => {
        const monthExpenses = expenses.filter((expense) =>
          expense.date.startsWith(month),
        );
        const total = sum(monthExpenses);

        const breakdown = CATEGORIES.map((name) => ({
          category: name,
          amount: sum(
            monthExpenses.filter((expense) => expense.category === name),
          ),
        }))
        .filter((row) => row.amount > 0)
        .sort((a, b) => b.amount - a.amount);

        const previousMonth = months[index + 1];
        let difference = 0;
        if (previousMonth) {
          const previousExpenses = expenses.
          filter((expense) => expense.date.startsWith(previousMonth));
          difference = total - sum
          (previousExpenses);
        }
      })}
    </main>
  );
}
