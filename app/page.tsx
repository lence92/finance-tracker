// app/page.tsx
// SERVER COMPONENT — no "use client", runs on the server

import { prisma } from "@/lib/prisma";
import DashboardCards from "@/components/DashboardCards";
import RecentTransactions from "@/components/RecentTransactions";
import SpendingChart from "@/components/SpendingChart";

// Fetch summary stats directly from DB — no API needed
async function getDashboardData() {
  const [transactions, totalIncome, totalExpenses] = await Promise.all([
    // Latest 5 transactions
    prisma.transaction.findMany({
      orderBy: { date: "desc" },
      take: 5,
    }),
    // Sum of all income
    prisma.transaction.aggregate({
      where: { type: "income" },
      _sum: { amount: true },
    }),
    // Sum of all expenses
    prisma.transaction.aggregate({
      where: { type: "expense" },
      _sum: { amount: true },
    }),
  ]);

  const income = totalIncome._sum.amount ?? 0;
  const expenses = totalExpenses._sum.amount ?? 0;
  const balance = income - expenses;

  return { transactions, income, expenses, balance };
}

export default async function DashboardPage() {
  const { transactions, income, expenses, balance } = await getDashboardData();

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Your financial overview</p>
      </div>

      {/* Summary Cards — Client Component for animations */}
      <DashboardCards balance={balance} income={income} expenses={expenses} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart — Client Component (Recharts needs browser) */}
        <SpendingChart income={income} expenses={expenses} />

        {/* Recent Transactions — Client Component for interactivity */}
        <RecentTransactions transactions={transactions} />
      </div>
    </div>
  );
}
