import { supabase } from './supabase';
import type { Category, CreateCategoryInput, TransactionType } from '../types';

/**
 * 获取分类列表
 * @param type 分类类型（可选，不传则获取所有）
 */
export async function getCategories(type?: TransactionType) {
  let query = supabase
    .from('categories')
    .select('*')
    .order('is_system', { ascending: false })
    .order('created_at', { ascending: true });

  if (type) {
    query = query.eq('type', type);
  }

  const { data, error } = await query;

  if (error) throw error;
  return data as Category[];
}

/**
 * 根据ID获取单个分类
 */
export async function getCategoryById(id: string) {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Category;
}

/**
 * 创建自定义分类
 */
export async function createCategory(input: CreateCategoryInput) {
  const { data, error } = await supabase
    .from('categories')
    .insert([input])
    .select()
    .single();

  if (error) throw error;
  return data as Category;
}

/**
 * 更新自定义分类
 */
export async function updateCategory(id: string, input: Partial<CreateCategoryInput>) {
  const { data, error } = await supabase
    .from('categories')
    .update(input)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Category;
}

/**
 * 删除自定义分类
 */
export async function deleteCategory(id: string) {
  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
