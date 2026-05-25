"use client";
// DashboardCards — Client Component

import { useState } from "react";

type DashboardProps = {
  balance: number;
  income: number;
  expenses: number;
};

export default function DashboardCards({
  balance,
  income,
  expenses,
}: DashboardProps) {
  return (
    <div>
      <h1>
        DashboardCards - {balance}, {income}, {expenses}
      </h1>
    </div>
  );
}
