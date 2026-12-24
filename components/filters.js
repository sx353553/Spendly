"use client";

import { CATEGORIES } from "@/lib/categories";
import { formatMonth } from "@/lib/helpers";
import { useRouter } from "next/navigation";

export default function Filters({ months, month, category }) {
  const router = useRouter();

  function handleMonthChanges(event) {
    router.push(`/?month=${event.target.value}&category=${category}`);
  }

  function handleCategoryChanges(event) {
    router.push(`/?month=${month}&category=${event.target.value}`);
  }

  return (
    <div className="filters">
      <select value={month} onChange={handleMonthChanges}>
        {months.map((m) => (
          <option key={m} value={m}>
            {formatMonth(m)}
          </option>
        ))}
      </select>

      <select value={category} onChange={handleCategoryChanges}>
        <option value="all">All Categories</option>
        {CATEGORIES.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
    </div>
  );
}
