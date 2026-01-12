import { supabase } from './supabase';
import type { Transaction, CreateTransactionInput, UpdateTransactionInput } from '../types';

/**
 * 获取交易记录列表
 * @param startDate 开始日期
 * @param endDate 结束日期
 * @param limit 限制数量
 * @param offset 偏移量
 */
export async function getTransactions(
  startDate?: string,
  endDate?: string,
  limit = 20,
  offset = 0
) {
  let query = supabase
    .from('transactions')
    .select(`
      *,
      category:categories(*)
    `)
    .order('transaction_date', { ascending: false })
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (startDate) {
    query = query.gte('transaction_date', startDate);
  }
  if (endDate) {
    query = query.lte('transaction_date', endDate);
  }

  const { data, error } = await query;

  if (error) throw error;
  return data as Transaction[];
}

/**
 * 根据ID获取单个交易记录
 */
export async function getTransactionById(id: string) {
  const { data, error } = await supabase
    .from('transactions')
    .select(`
      *,
      category:categories(*)
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Transaction;
}

/**
 * 创建交易记录
 */
export async function createTransaction(input: CreateTransactionInput) {
  const { data, error } = await supabase
    .from('transactions')
    .insert([input])
    .select(`
      *,
      category:categories(*)
    `)
    .single();

  if (error) throw error;
  return data as Transaction;
}

/**
 * 更新交易记录
 */
export async function updateTransaction(id: string, input: UpdateTransactionInput) {
  const { data, error } = await supabase
    .from('transactions')
    .update(input)
    .eq('id', id)
    .select(`
      *,
      category:categories(*)
    `)
    .single();

  if (error) throw error;
  return data as Transaction;
}

/**
 * 删除交易记录
 */
export async function deleteTransaction(id: string) {
  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

/**
 * 获取统计数据
 */
export async function getStatistics(startDate: string, endDate: string) {
  const { data, error } = await supabase
    .from('transactions')
    .select('amount, type')
    .gte('transaction_date', startDate)
    .lte('transaction_date', endDate);

  if (error) throw error;

  const totalIncome = data
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = data
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  };
}

/**
 * 获取分类统计
 */
export async function getCategoryStatistics(
  startDate: string,
  endDate: string,
  type: 'income' | 'expense'
) {
  const { data, error } = await supabase
    .from('transactions')
    .select(`
      amount,
      category:categories(id, name, icon, color)
    `)
    .eq('type', type)
    .gte('transaction_date', startDate)
    .lte('transaction_date', endDate);

  if (error) throw error;

  // 按分类聚合
  const categoryMap = new Map<string, {
    category_id: string;
    category_name: string;
    category_icon: string;
    category_color: string;
    total_amount: number;
    transaction_count: number;
  }>();

  data.forEach((transaction: any) => {
    const cat = transaction.category;
    if (!cat) return;

    const existing = categoryMap.get(cat.id);
    if (existing) {
      existing.total_amount += Number(transaction.amount);
      existing.transaction_count += 1;
    } else {
      categoryMap.set(cat.id, {
        category_id: cat.id,
        category_name: cat.name,
        category_icon: cat.icon,
        category_color: cat.color,
        total_amount: Number(transaction.amount),
        transaction_count: 1,
      });
    }
  });

  const total = Array.from(categoryMap.values())
    .reduce((sum, cat) => sum + cat.total_amount, 0);

  return Array.from(categoryMap.values())
    .map(cat => ({
      ...cat,
      percentage: total > 0 ? (cat.total_amount / total) * 100 : 0,
    }))
    .sort((a, b) => b.total_amount - a.total_amount);
}
