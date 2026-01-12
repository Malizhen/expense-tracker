import React from 'react';
import { useTransactions } from '../contexts/TransactionContext';

export default function CategoriesPage() {
  const { categories } = useTransactions();

  const expenseCategories = categories.filter(c => c.type === 'expense');
  const incomeCategories = categories.filter(c => c.type === 'income');

  return (
    <div className="px-4 py-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">分类管理</h1>

      {/* Expense Categories */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b">
          <h2 className="font-semibold text-gray-900">支出分类</h2>
        </div>
        <div className="grid grid-cols-4 gap-4 p-4">
          {expenseCategories.map((category) => (
            <div key={category.id} className="flex flex-col items-center">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-semibold mb-2"
                style={{ backgroundColor: category.color }}
              >
                {category.icon[0]}
              </div>
              <span className="text-xs text-gray-700 text-center">{category.name}</span>
              {category.is_system && (
                <span className="text-xs text-gray-400">系统</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Income Categories */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b">
          <h2 className="font-semibold text-gray-900">收入分类</h2>
        </div>
        <div className="grid grid-cols-4 gap-4 p-4">
          {incomeCategories.map((category) => (
            <div key={category.id} className="flex flex-col items-center">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-semibold mb-2"
                style={{ backgroundColor: category.color }}
              >
                {category.icon[0]}
              </div>
              <span className="text-xs text-gray-700 text-center">{category.name}</span>
              {category.is_system && (
                <span className="text-xs text-gray-400">系统</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
