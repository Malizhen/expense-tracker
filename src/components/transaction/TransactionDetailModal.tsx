import React, { useState } from 'react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { Edit2, Trash2 } from 'lucide-react';
import type { Transaction } from '../../types';

interface TransactionDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: Transaction | null;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => Promise<void>;
}

export default function TransactionDetailModal({
  isOpen,
  onClose,
  transaction,
  onEdit,
  onDelete,
}: TransactionDetailModalProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!transaction) return null;

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(transaction.id);
      setShowDeleteConfirm(false);
      onClose();
    } catch (error) {
      console.error('Failed to delete transaction:', error);
    } finally {
      setDeleting(false);
    }
  };

  const handleEdit = () => {
    onEdit(transaction);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="账单详情" size="md">
      <div className="space-y-6">
        {/* Transaction Type Badge */}
        <div className="flex justify-center">
          <span
            className={`px-4 py-1 rounded-full text-sm font-medium ${
              transaction.type === 'income'
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {transaction.type === 'income' ? '收入' : '支出'}
          </span>
        </div>

        {/* Amount */}
        <div className="text-center py-4">
          <div className="text-4xl font-bold">
            <span className={transaction.type === 'income' ? 'text-green-600' : 'text-gray-900'}>
              {transaction.type === 'income' ? '+' : '-'}¥{Number(transaction.amount).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-4 bg-gray-50 rounded-xl p-4">
          {/* Category */}
          <div className="flex items-center space-x-3">
            <div className="text-sm text-gray-500 w-20">分类</div>
            <div className="flex items-center space-x-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                style={{ backgroundColor: transaction.category?.color || '#6B7280' }}
              >
                {transaction.category?.icon?.[0] || '?'}
              </div>
              <span className="font-medium text-gray-900">
                {transaction.category?.name || '未分类'}
              </span>
            </div>
          </div>

          {/* Date */}
          <div className="flex items-center space-x-3">
            <div className="text-sm text-gray-500 w-20">日期</div>
            <div className="font-medium text-gray-900">
              {format(new Date(transaction.transaction_date), 'yyyy年M月d日 EEEE', { locale: zhCN })}
            </div>
          </div>

          {/* Description */}
          {transaction.description && (
            <div className="flex space-x-3">
              <div className="text-sm text-gray-500 w-20">备注</div>
              <div className="flex-1 text-gray-900">{transaction.description}</div>
            </div>
          )}

          {/* Created At */}
          <div className="flex items-center space-x-3">
            <div className="text-sm text-gray-500 w-20">创建时间</div>
            <div className="text-sm text-gray-600">
              {format(new Date(transaction.created_at), 'yyyy-MM-dd HH:mm')}
            </div>
          </div>
        </div>

        {/* Delete Confirmation */}
        {showDeleteConfirm ? (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="text-red-800 font-medium mb-3">确定要删除这笔账单吗？</div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deleting}
                className="flex-1"
              >
                取消
              </Button>
              <Button
                variant="danger"
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1"
              >
                {deleting ? '删除中...' : '确定删除'}
              </Button>
            </div>
          </div>
        ) : (
          /* Action Buttons */
          <div className="flex gap-3 pt-2">
            <Button
              variant="secondary"
              onClick={handleEdit}
              className="flex-1 flex items-center justify-center gap-2"
            >
              <Edit2 size={18} />
              编辑
            </Button>
            <Button
              variant="danger"
              onClick={() => setShowDeleteConfirm(true)}
              className="flex-1 flex items-center justify-center gap-2"
            >
              <Trash2 size={18} />
              删除
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
}
