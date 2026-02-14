-- ==============================================================================
-- ZAKI DASHBOARD SCHEMA UPDATE
-- Run this script in your Supabase SQL Editor to support Stock, Sizes, and Colors.
-- ==============================================================================

-- 1. Add new columns to 'products' table if they don't exist
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS sizes TEXT[] DEFAULT '{}';
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS colors TEXT[] DEFAULT '{}';
-- Note: 'stock_quantity' already exists in previous schema, but ensuring it here.
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS stock_quantity INTEGER DEFAULT 0;

-- 2. Update RLS policies to ensure Admin can write to these new columns
-- (Existing polices from fix_rls_permissions.sql should cover this, but good to double check)
-- No extra SQL needed if "Enable Update for All" is active.

-- 3. Notify user
-- "Schema updated successfully. Products now support sizes and colors arrays."
