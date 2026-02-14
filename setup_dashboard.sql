-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Products Table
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

-- 2. Orders Table
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id UUID REFERENCES auth.users(id),
  full_name TEXT,
  email TEXT,
  phone TEXT,
  address TEXT,
  total_price DECIMAL(10, 2) NOT NULL DEFAULT 0,
  status TEXT DEFAULT 'pending', -- 'pending', 'shipped', 'delivered', 'cancelled'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 3. Order Items Table (Linking Orders to Products)
CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  quantity INTEGER DEFAULT 1,
  price_at_purchase DECIMAL(10, 2) NOT NULL, -- Snapshot of price when bought
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable RLS
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Policies for Products
CREATE POLICY "Public Read Products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Admin Insert Products" ON public.products FOR INSERT WITH CHECK ( auth.role() = 'authenticated' ); -- Adjust if strict admin check needed
CREATE POLICY "Admin Update Products" ON public.products FOR UPDATE USING ( auth.role() = 'authenticated' );
CREATE POLICY "Admin Delete Products" ON public.products FOR DELETE USING ( auth.role() = 'authenticated' );

-- Policies for Orders
CREATE POLICY "Admin Read Orders" ON public.orders FOR SELECT USING ( auth.role() = 'authenticated' ); -- Or specific user check
CREATE POLICY "User Create Orders" ON public.orders FOR INSERT WITH CHECK ( true ); -- Allow public/users to create orders
CREATE POLICY "Admin Update Orders" ON public.orders FOR UPDATE USING ( auth.role() = 'authenticated' );

-- Policies for Order Items
CREATE POLICY "Read Order Items" ON public.order_items FOR SELECT USING ( true );
CREATE POLICY "Create Order Items" ON public.order_items FOR INSERT WITH CHECK ( true );

-- Storage Bucket for Products
-- Ensure a bucket named 'products' exists in Supabase Storage
-- Policy: Public Read
-- Policy: Authenticated Upload
