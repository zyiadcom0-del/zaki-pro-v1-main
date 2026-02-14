-- ==============================================================================
-- ZAKI DASHBOARD SCHEMA UPDATE V3
-- Run this script in your Supabase SQL Editor.
-- ==============================================================================

-- 1. Add 'images' column to support product galleries
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS images TEXT[] DEFAULT '{}';

-- 2. (Optional) Backfill 'images' from existing 'image_url' for consistency
-- This ensures that if you have a main image, it's also in the gallery list.
UPDATE public.products 
SET images = ARRAY[image_url] 
WHERE image_url IS NOT NULL AND (images IS NULL OR images = '{}');

-- 3. Ensure RLS allows updating this new column (existing policies typically use triggers or simple policies)
-- No action needed if standard 'USING(true)' policies are active.
