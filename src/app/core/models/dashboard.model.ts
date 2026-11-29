import { Transaction } from './transaction.model';
import { Budget } from './budget.model';
import { SavingsGoal } from './savings-goal.model';

export interface CategoryExpense { categoryName: string; totalAmount: number; percentage?: number; }

export interface DashboardSummary {
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlySavings: number;
  savingsRate: number;
  recentTransactions: Transaction[];
  categoryExpenses: CategoryExpense[];
  budgetUtilization: Budget[];
  activeSavingsGoals: SavingsGoal[];
}
