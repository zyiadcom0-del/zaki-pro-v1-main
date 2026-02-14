-- ==============================================================================
-- ZAKI DASHBOARD PLACEHOLDER PRODUCTS
-- Run this script in your Supabase SQL Editor to populate initial categories.
-- ==============================================================================

-- Insert placeholder products for the main categories
INSERT INTO public.products (name, category, price, stock_quantity, description, image_url, sizes, colors)
VALUES
    ('Men''s Collection (Placeholder)', 'Men', 0, 0, 'Start adding your Men''s collection here. Upload images and set prices.', NULL, '{}', '{}'),
    ('Women''s Collection (Placeholder)', 'Women', 0, 0, 'Start adding your Women''s collection here. Upload images and set prices.', NULL, '{}', '{}'),
    ('Bags (Placeholder)', 'Accessories', 0, 0, 'Start adding your Bags collection here. Upload images and set prices.', NULL, '{}', '{}'),
    ('Shawls (Placeholder)', 'Accessories', 0, 0, 'Start adding your Shawls collection here. Upload images and set prices.', NULL, '{}', '{}');

-- Ensure the product-images bucket is accessible (if not already set in previous scripts)
-- Note: Bucket creation is usually done via the UI or Storage API, but policy can be set here.
-- The dashboard code is already updated to use 'product-images'.

-- Confirm insertion
-- SELECT * FROM public.products ORDER BY created_at DESC;
