"use client";
// SpendingChart — Client Component

import { useState } from "react";

type SpendingChartProps = {
  income: number;
  expenses: number;
};

export default function SpendingChart({
  income,
  expenses,
}: SpendingChartProps) {
  return (
    <div>
      <h1>
        SpendingChart - {income}, {expenses}{" "}
      </h1>
    </div>
  );
}
