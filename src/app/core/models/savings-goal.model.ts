export type GoalStatus = 'Active' | 'Completed' | 'Cancelled';
export const GOAL_STATUSES: GoalStatus[] = ['Active', 'Completed', 'Cancelled'];

export interface SavingsGoal {
  goalId: number;
  goalName: string;
  targetAmount: number;
  currentAmount: number;
  targetDate?: string | null;
  status: GoalStatus;
}

export interface SavingsGoalRequest {
  goalName: string;
  targetAmount: number;
  currentAmount: number;
  targetDate?: string | null;
  status: GoalStatus;
}
