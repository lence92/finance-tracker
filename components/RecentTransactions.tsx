"use client";
// RecentTransactions — Client Component

import { useState } from "react";

type Transaction = {
  id: string;
  amount: number;
  type: string;
  category: string;
  note: string | null;
  date: Date;
};

type RecentTransactionsProps = {
  transactions: Transaction[];
};

export default function RecentTransactions({
  transactions,
}: RecentTransactionsProps) {
  return (
    <div>
      <h1>RecentTransactions</h1>
    </div>
  );
}
