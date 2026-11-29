export interface Budget {
  budgetId: number;
  categoryId: number;
  categoryName?: string;
  budgetMonth: string; // yyyy-MM-01
  budgetAmount: number;
  actualExpense?: number;
  remainingBudget?: number;
  utilizationPercent?: number;
}

export interface BudgetRequest {
  categoryId: number;
  budgetMonth: string;
  budgetAmount: number;
}
