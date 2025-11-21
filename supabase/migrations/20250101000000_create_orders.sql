-- Create orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  pickup_time TEXT NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  items JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert and read orders
CREATE POLICY "Allow public insert" ON orders FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow public select" ON orders FOR SELECT TO anon USING (true);
