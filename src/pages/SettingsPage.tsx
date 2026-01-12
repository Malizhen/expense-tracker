import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/common/Button';
import { LogOut, User, Mail } from 'lucide-react';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Failed to sign out:', error);
    }
  };

  return (
    <div className="px-4 py-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">设置</h1>

      {/* User Info */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b">
          <h2 className="font-semibold text-gray-900">用户信息</h2>
        </div>
        <div className="p-4 space-y-4">
          <div className="flex items-center space-x-3">
            <User className="text-gray-400" size={20} />
            <div>
              <div className="text-sm text-gray-500">用户ID</div>
              <div className="text-gray-900 font-mono text-sm">{user?.id.slice(0, 8)}...</div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Mail className="text-gray-400" size={20} />
            <div>
              <div className="text-sm text-gray-500">邮箱</div>
              <div className="text-gray-900">{user?.email}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b">
          <h2 className="font-semibold text-gray-900">应用设置</h2>
        </div>
        <div className="p-4 text-center text-gray-500">
          更多设置功能开发中...
        </div>
      </div>

      {/* Logout */}
      <Button
        variant="danger"
        className="w-full"
        onClick={handleSignOut}
      >
        <LogOut size={20} className="mr-2" />
        退出登录
      </Button>
    </div>
  );
}
