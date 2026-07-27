-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create tables (Drizzle will handle this via migrations, but this is for reference)
-- Run: npx drizzle-kit generate && npx drizzle-kit migrate

-- RLS Policies
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE scent_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Public read access for active products and related data
CREATE POLICY "Allow public read access" ON products
  FOR SELECT USING (status = 'active');

CREATE POLICY "Allow public read access" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Allow public read access" ON product_images
  FOR SELECT USING (true);

CREATE POLICY "Allow public read access" ON scent_notes
  FOR SELECT USING (true);

-- Customers can only read/write their own data
CREATE POLICY "Users can read own data" ON customers
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON customers
  FOR UPDATE USING (auth.uid() = id);

-- Orders: users can read their own orders
CREATE POLICY "Users can read own orders" ON orders
  FOR SELECT USING (auth.uid() = customer_id);

CREATE POLICY "Users can create orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = customer_id);

-- Order items: users can read items belonging to their orders
CREATE POLICY "Users can read own order items" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.customer_id = auth.uid()
    )
  );

-- Admin role check function
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM auth.users 
    WHERE id = auth.uid() 
    AND raw_user_meta_data->>'role' = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Admin policies (full access)
CREATE POLICY "Admin full access" ON products
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admin full access" ON orders
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admin full access" ON order_items
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admin full access" ON customers
  FOR ALL USING (public.is_admin());
