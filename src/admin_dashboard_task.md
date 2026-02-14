# Admin Dashboard Implementation

## Overview
Added a protected Admin Dashboard accessible at `/admin`.

## Features
1.  **Access Control**: Restricted to specific emails (`marketing.agency.leader@gmail.com`) or users with `admin` role.
2.  **Dashboard Stats**: Displays Total Revenue, Total Orders, and Total Products.
3.  **Add Product Form**: Allows adding new products to the shop (inserts into Supabase `products` table).
4.  **Recent Orders**: Lists the latest 10 orders with status and amount.

## Files Created/Modified
- `src/pages/AdminDashboard.tsx`: Main dashboard component.
- `src/App.tsx`: Added `/admin` route.

## Usage
Navigate to `/admin`. If not logged in, you will be redirected to login. If logged in but unauthorized, you will be redirected to home.

## Configuration
To add more admin emails, edit `ALLOWED_EMAILS` in `src/pages/AdminDashboard.tsx`.
