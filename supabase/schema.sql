-- =====================================================================
-- D'Drinks Café — Supabase PostgreSQL Schema
-- Stores café orders, preferences (Jain / Less Ice / etc.), and line items
-- =====================================================================

CREATE TABLE IF NOT EXISTS public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_number INTEGER NOT NULL UNIQUE,
  customer_name TEXT NOT NULL DEFAULT 'Guest',
  phone TEXT NOT NULL DEFAULT '',
  note TEXT DEFAULT '',
  order_mode TEXT NOT NULL CHECK (order_mode IN ('dine-in', 'takeaway', 'delivery')),
  preferences JSONB NOT NULL DEFAULT '["Regular"]'::jsonb,
  total_price_inr INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('pending', 'preparing', 'confirmed', 'completed')),
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,
  name TEXT NOT NULL,
  qty INTEGER NOT NULL CHECK (qty > 0),
  unit_price_inr INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ddrinks_orders_created_at ON public.orders (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ddrinks_orders_order_number ON public.orders (order_number);
CREATE INDEX IF NOT EXISTS idx_ddrinks_order_items_order_id ON public.order_items (order_id);

-- Expose tables to Supabase Data API (RLS policies below still apply)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT ON public.orders TO anon, authenticated;
GRANT SELECT, INSERT ON public.order_items TO anon, authenticated;

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public order insert" ON public.orders;
CREATE POLICY "Allow public order insert"
  ON public.orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public order read" ON public.orders;
CREATE POLICY "Allow public order read"
  ON public.orders FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Allow public order_items insert" ON public.order_items;
CREATE POLICY "Allow public order_items insert"
  ON public.order_items FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public order_items read" ON public.order_items;
CREATE POLICY "Allow public order_items read"
  ON public.order_items FOR SELECT
  TO anon, authenticated
  USING (true);
