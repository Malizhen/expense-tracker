import React, { useState } from 'react';
import { useTransactions } from '../contexts/TransactionContext';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { Plus } from 'lucide-react';
import AddTransactionModal from '../components/transaction/AddTransactionModal';
import TransactionDetailModal from '../components/transaction/TransactionDetailModal';
import type { Transaction } from '../types';

export default function HomePage() {
  const { transactions, categories, loading, currentMonth, createTransaction, updateTransaction, deleteTransaction } = useTransactions();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  // 计算本月统计
  const statistics = transactions.reduce(
    (acc, t) => {
      if (t.type === 'income') {
        acc.totalIncome += Number(t.amount);
      } else {
        acc.totalExpense += Number(t.amount);
      }
      return acc;
    },
    { totalIncome: 0, totalExpense: 0 }
  );

  const balance = statistics.totalIncome - statistics.totalExpense;

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          {format(currentMonth, 'yyyy年M月', { locale: zhCN })}
        </h1>
      </div>

      {/* Statistics Cards */}
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        <div className="flex-1 min-w-[160px] bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
          <div className="text-sm text-green-700 mb-1">总收入</div>
          <div className="text-2xl font-bold text-green-700">
            ¥{statistics.totalIncome.toFixed(2)}
          </div>
        </div>

        <div className="flex-1 min-w-[160px] bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4">
          <div className="text-sm text-red-700 mb-1">总支出</div>
          <div className="text-2xl font-bold text-red-700">
            ¥{statistics.totalExpense.toFixed(2)}
          </div>
        </div>

        <div className="flex-1 min-w-[160px] bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
          <div className="text-sm text-blue-700 mb-1">结余</div>
          <div className="text-2xl font-bold text-blue-700">
            ¥{balance.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b">
          <h2 className="font-semibold text-gray-900">最近账单</h2>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-500">加载中...</div>
        ) : transactions.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            还没有账单记录
            <br />
            点击下方按钮开始记账
          </div>
        ) : (
          <div className="divide-y">
            {transactions.slice(0, 10).map((transaction) => (
              <div 
                key={transaction.id} 
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => {
                  setSelectedTransaction(transaction);
                  setShowDetailModal(true);
                }}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
                    style={{ backgroundColor: transaction.category?.color || '#6B7280' }}
                  >
                    {transaction.category?.icon?.[0] || '?'}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      {transaction.category?.name || '未分类'}
                    </div>
                    {transaction.description && (
                      <div className="text-sm text-gray-500">{transaction.description}</div>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`font-semibold ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-gray-900'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}¥{Number(transaction.amount).toFixed(2)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {format(new Date(transaction.transaction_date), 'M/d')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={() => setShowAddModal(true)}
        className="fixed right-4 bottom-20 w-14 h-14 bg-primary rounded-full shadow-lg flex items-center justify-center text-white hover:bg-blue-600 transition-colors"
      >
        <Plus size={28} />
      </button>

      {/* Add Transaction Modal */}
      <AddTransactionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        categories={categories}
        onSubmit={createTransaction}
      />

      {/* Transaction Detail Modal */}
      <TransactionDetailModal
        isOpen={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedTransaction(null);
        }}
        transaction={selectedTransaction}
        onEdit={(transaction) => {
          setEditingTransaction(transaction);
          setShowAddModal(true);
        }}
        onDelete={deleteTransaction}
      />
    </div>
  );
}
