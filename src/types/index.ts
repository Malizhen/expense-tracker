// 交易类型枚举
export type TransactionType = 'income' | 'expense';

// 用户信息类型
export interface User {
  id: string;
  email: string;
  created_at: string;
}

// 分类类型
export interface Category {
  id: string;
  user_id: string | null;
  name: string;
  type: TransactionType;
  icon: string;
  color: string;
  is_system: boolean;
  created_at: string;
}

// 交易记录类型
export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  type: TransactionType;
  category_id: string;
  category?: Category; // 关联的分类信息
  description: string;
  transaction_date: string;
  created_at: string;
  updated_at: string;
}

// 创建交易记录的输入类型
export interface CreateTransactionInput {
  amount: number;
  type: TransactionType;
  category_id: string;
  description?: string;
  transaction_date: string;
}

// 更新交易记录的输入类型
export interface UpdateTransactionInput {
  amount?: number;
  type?: TransactionType;
  category_id?: string;
  description?: string;
  transaction_date?: string;
}

// 创建分类的输入类型
export interface CreateCategoryInput {
  name: string;
  type: TransactionType;
  icon: string;
  color: string;
}

// 统计数据类型
export interface Statistics {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  incomeChange: number; // 环比变化百分比
  expenseChange: number; // 环比变化百分比
}

// 分类统计类型
export interface CategoryStatistics {
  category_id: string;
  category_name: string;
  category_icon: string;
  category_color: string;
  total_amount: number;
  transaction_count: number;
  percentage: number; // 占总支出/收入的百分比
}

// 日期范围类型
export interface DateRange {
  startDate: string;
  endDate: string;
}

// 趋势数据点类型
export interface TrendDataPoint {
  date: string;
  income: number;
  expense: number;
}

// 认证状态类型
export interface AuthState {
  user: User | null;
  loading: boolean;
}

// 预设分类数据
export interface PresetCategory {
  name: string;
  type: TransactionType;
  icon: string;
  color: string;
}
