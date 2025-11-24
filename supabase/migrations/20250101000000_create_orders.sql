-- Create orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  pickup_time TEXT NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  items JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to insert their own orders
CREATE POLICY "Users can insert own orders" ON orders 
  FOR INSERT 
  TO authenticated 
  WITH CHECK (auth.uid() = user_id);

-- Allow authenticated users to view their own orders
CREATE POLICY "Users can view own orders" ON orders 
  FOR SELECT 
  TO authenticated 
  USING (auth.uid() = user_id);

-- Allow authenticated users to update their own orders
CREATE POLICY "Users can update own orders" ON orders 
  FOR UPDATE 
  TO authenticated 
  USING (auth.uid() = user_id);

-- Allow authenticated users to delete their own orders
CREATE POLICY "Users can delete own orders" ON orders 
  FOR DELETE 
  TO authenticated 
  USING (auth.uid() = user_id);
