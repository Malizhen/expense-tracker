import React, { useState } from 'react';
import { format } from 'date-fns';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../common/Input';
import type { TransactionType, Category } from '../../types';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  onSubmit: (data: {
    amount: number;
    type: TransactionType;
    category_id: string;
    description: string;
    transaction_date: string;
  }) => Promise<void>;
}

export default function AddTransactionModal({
  isOpen,
  onClose,
  categories,
  onSubmit,
}: AddTransactionModalProps) {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const filteredCategories = categories.filter((c) => c.type === type);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const amountNum = parseFloat(amount);
    if (!amountNum || amountNum <= 0) {
      setError('请输入有效的金额');
      return;
    }

    if (!categoryId) {
      setError('请选择分类');
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        amount: amountNum,
        type,
        category_id: categoryId,
        description: description.trim(),
        transaction_date: date,
      });

      // 重置表单
      setAmount('');
      setCategoryId('');
      setDescription('');
      setDate(format(new Date(), 'yyyy-MM-dd'));
      onClose();
    } catch (err: any) {
      setError(err.message || '保存失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setAmount('');
      setCategoryId('');
      setDescription('');
      setError('');
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="记一笔" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Type Selector */}
        <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setType('expense');
              setCategoryId('');
            }}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
              type === 'expense'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            支出
          </button>
          <button
            type="button"
            onClick={() => {
              setType('income');
              setCategoryId('');
            }}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
              type === 'income'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            收入
          </button>
        </div>

        {/* Amount Input */}
        <div className="bg-gray-50 rounded-xl p-6 text-center">
          <div className="text-sm text-gray-500 mb-2">金额</div>
          <div className="flex items-center justify-center">
            <span className="text-3xl text-gray-400 mr-1">¥</span>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="text-4xl font-bold text-center bg-transparent border-none outline-none w-full max-w-xs"
              autoFocus
            />
          </div>
        </div>

        {/* Category Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            选择分类
          </label>
          <div className="grid grid-cols-4 gap-3">
            {filteredCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setCategoryId(category.id)}
                className={`flex flex-col items-center p-3 rounded-xl transition-all ${
                  categoryId === category.id
                    ? 'bg-primary bg-opacity-10 ring-2 ring-primary'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-semibold mb-2"
                  style={{ backgroundColor: category.color }}
                >
                  {category.icon[0]}
                </div>
                <span className="text-xs text-gray-700 text-center line-clamp-1">
                  {category.name}
                </span>
              </button>
            ))}
          </div>
          {filteredCategories.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              暂无{type === 'expense' ? '支出' : '收入'}分类
            </div>
          )}
        </div>

        {/* Date Input */}
        <Input
          label="日期"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          max={format(new Date(), 'yyyy-MM-dd')}
        />

        {/* Description Input */}
        <Input
          label="备注（可选）"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="添加备注"
          maxLength={50}
        />

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={loading}
            className="flex-1"
          >
            取消
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={loading || !amount || !categoryId}
            className="flex-1"
          >
            {loading ? '保存中...' : '保存'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
