import { getExpenses } from "@/lib/expenses";
import { formatMoney, sum, getMonths } from "@/lib/helpers";
import Filters from "@/components/filters";
import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";

export default async function HomePage({ searchParams }) {
  const filters = await searchParams;
  const expenses = await getExpenses();

  if(expenses.length === 0) {
    return (
      <main>
        <h1>Expenses</h1>
        <p className="muted">No expenses yet</p>
        <Link href="/expenses/new" ClassName="+ Add expenses"></Link>
      </main>
    )
  }

  const months = getMonths(expenses);
  const month = filters.month ?? months[0];
  const category = filters.category ?? "all";

  const monthExpenses = expenses.filter((expense) => expense.date.startsWith(month));
  const showExpenses = category === "all" ? monthExpenses : monthExpenses.filter((expense) => expense.category === category)

  return (
    <main>
      <div className="page-header">
        <h1>Expenses</h1>
        <Link href="/expenses/new" className="button">
          + Add expense
        </Link>
      </div>

      <section className="card">
        <div className="list-header">
          <h2>All expenses</h2>
          <p className="total">{formatMoney(sum(expenses))} </p>
        </div>
        <ul className="expense-list">
          {expenses.map((expense) => (
            <li key={expense.id} className="expense">
              <div>
                <p className="expense-title">{expense.title}</p>
                <p className="muted">
                  {expense.category} · {expense.date}
                </p>
              </div>
              <p className="expense-amount">{formatMoney(expense.amount)}</p>
              <div className="expense-actions">
                <Link  href={`/expenses/${expense.id}/edit`}>Edit</Link>
              <DeleteButton id={expense.id} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
