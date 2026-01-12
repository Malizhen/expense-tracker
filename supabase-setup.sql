-- 创建分类表
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  is_system BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建交易记录表
CREATE TABLE IF NOT EXISTS transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(10, 2) NOT NULL CHECK (amount > 0),
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  category_id UUID REFERENCES categories(id) ON DELETE RESTRICT NOT NULL,
  description TEXT DEFAULT '',
  transaction_date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(transaction_date DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_category ON transactions(category_id);
CREATE INDEX IF NOT EXISTS idx_categories_user_id ON categories(user_id);
CREATE INDEX IF NOT EXISTS idx_categories_type ON categories(type);

-- 启用 RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- 分类表 RLS 策略
-- 用户可以查看系统分类和自己的分类
CREATE POLICY "Users can view system categories and their own categories"
ON categories FOR SELECT
USING (is_system = TRUE OR auth.uid() = user_id);

-- 用户只能创建自己的分类
CREATE POLICY "Users can create their own categories"
ON categories FOR INSERT
WITH CHECK (auth.uid() = user_id AND is_system = FALSE);

-- 用户只能更新自己的非系统分类
CREATE POLICY "Users can update their own non-system categories"
ON categories FOR UPDATE
USING (auth.uid() = user_id AND is_system = FALSE)
WITH CHECK (auth.uid() = user_id AND is_system = FALSE);

-- 用户只能删除自己的非系统分类
CREATE POLICY "Users can delete their own non-system categories"
ON categories FOR DELETE
USING (auth.uid() = user_id AND is_system = FALSE);

-- 交易记录表 RLS 策略
-- 用户只能查看自己的交易记录
CREATE POLICY "Users can view their own transactions"
ON transactions FOR SELECT
USING (auth.uid() = user_id);

-- 用户只能创建自己的交易记录
CREATE POLICY "Users can create their own transactions"
ON transactions FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- 用户只能更新自己的交易记录
CREATE POLICY "Users can update their own transactions"
ON transactions FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- 用户只能删除自己的交易记录
CREATE POLICY "Users can delete their own transactions"
ON transactions FOR DELETE
USING (auth.uid() = user_id);

-- 创建更新时间触发器函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 为交易表添加更新时间触发器
DROP TRIGGER IF EXISTS update_transactions_updated_at ON transactions;
CREATE TRIGGER update_transactions_updated_at
BEFORE UPDATE ON transactions
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- 插入系统预设分类（支出）
INSERT INTO categories (user_id, name, type, icon, color, is_system) VALUES
  (NULL, '餐饮', 'expense', 'UtensilsCrossed', '#EF4444', TRUE),
  (NULL, '交通', 'expense', 'Car', '#F59E0B', TRUE),
  (NULL, '购物', 'expense', 'ShoppingBag', '#EC4899', TRUE),
  (NULL, '娱乐', 'expense', 'Gamepad2', '#8B5CF6', TRUE),
  (NULL, '住房', 'expense', 'Home', '#3B82F6', TRUE),
  (NULL, '医疗', 'expense', 'Heart', '#10B981', TRUE),
  (NULL, '教育', 'expense', 'BookOpen', '#06B6D4', TRUE),
  (NULL, '其他', 'expense', 'MoreHorizontal', '#6B7280', TRUE)
ON CONFLICT DO NOTHING;

-- 插入系统预设分类（收入）
INSERT INTO categories (user_id, name, type, icon, color, is_system) VALUES
  (NULL, '工资', 'income', 'Wallet', '#10B981', TRUE),
  (NULL, '奖金', 'income', 'Award', '#F59E0B', TRUE),
  (NULL, '兼职', 'income', 'Briefcase', '#3B82F6', TRUE),
  (NULL, '理财', 'income', 'TrendingUp', '#8B5CF6', TRUE),
  (NULL, '红包', 'income', 'Gift', '#EF4444', TRUE),
  (NULL, '其他', 'income', 'MoreHorizontal', '#6B7280', TRUE)
ON CONFLICT DO NOTHING;
