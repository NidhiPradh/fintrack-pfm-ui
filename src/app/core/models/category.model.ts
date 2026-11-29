export type CategoryType = 'Income' | 'Expense';

export interface Category {
  categoryId: number;
  userId: number | null; // null => shared default category
  categoryName: string;
  categoryType: CategoryType;
  isActive: boolean;
}

export interface CategoryRequest {
  categoryName: string;
  categoryType: CategoryType;
}
