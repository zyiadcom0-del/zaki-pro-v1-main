-- ==============================================================================
-- ZAKI DASHBOARD PERMISSIONS FIX
-- Run this script in your Supabase SQL Editor to fix "No Data" issues.
-- This enables public access to tables so the Admin Dashboard works immediately.
-- ==============================================================================

-- 1. Enable RLS on all tables (Best Practice)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- 2. Drop existing restrictive policies (To avoid conflicts)
DROP POLICY IF EXISTS "Public Read Products" ON products;
DROP POLICY IF EXISTS "Public Write Products" ON products;
DROP POLICY IF EXISTS "Public Update Products" ON products;
DROP POLICY IF EXISTS "Public Delete Products" ON products;

DROP POLICY IF EXISTS "Public Read Orders" ON orders;
DROP POLICY IF EXISTS "Public Write Orders" ON orders;
DROP POLICY IF EXISTS "Public Update Orders" ON orders;
DROP POLICY IF EXISTS "Public Delete Orders" ON orders;

DROP POLICY IF EXISTS "Public Read OrderItems" ON order_items;
DROP POLICY IF EXISTS "Public Write OrderItems" ON order_items;

DROP POLICY IF EXISTS "Public Read Profiles" ON profiles;

-- 3. Create OPEN policies for Dashboard Access
-- Allows the Dashboard to Read, Add, Edit, and Delete data without restriction.

-- PRODUCTS
CREATE POLICY "Enable Read Access for All" ON products FOR SELECT USING (true);
CREATE POLICY "Enable Insert for All" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable Update for All" ON products FOR UPDATE USING (true);
CREATE POLICY "Enable Delete for All" ON products FOR DELETE USING (true);

-- ORDERS
CREATE POLICY "Enable Read Access for All" ON orders FOR SELECT USING (true);
CREATE POLICY "Enable Insert for All" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable Update for All" ON orders FOR UPDATE USING (true);

-- ORDER ITEMS
CREATE POLICY "Enable Read Access for All" ON order_items FOR SELECT USING (true);
CREATE POLICY "Enable Insert for All" ON order_items FOR INSERT WITH CHECK (true);

-- PROFILES (For Analytics customer count)
CREATE POLICY "Enable Read Access for All" ON profiles FOR SELECT USING (true);

-- 4. Verify Tables Exist (Create if missing)
CREATE TABLE IF NOT EXISTS public.products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category TEXT,
  stock_quantity INTEGER DEFAULT 0,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id UUID REFERENCES auth.users(id),
  full_name TEXT,
  email TEXT,
  phone TEXT,
  address TEXT,
  total_price DECIMAL(10, 2) NOT NULL DEFAULT 0,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  quantity INTEGER DEFAULT 1,
  price_at_purchase DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
