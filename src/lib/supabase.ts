import { createClient, SupabaseClient } from '@supabase/supabase-js';

export interface OrderRecordItem {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export interface DDrinksOrderRecord {
  order_number: number;
  customer_name: string;
  phone: string;
  note: string;
  order_mode: 'dine-in' | 'takeaway' | 'delivery';
  preferences: string[];
  total_price_inr: number;
  status: 'pending' | 'preparing' | 'confirmed' | 'completed';
  items: OrderRecordItem[];
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseKey &&
    !supabaseUrl.includes('YOUR_PROJECT_ID') &&
    !supabaseKey.includes('YOUR_PUBLISHABLE_KEY')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseKey!)
  : null;

export async function saveDDrinksOrder(
  order: DDrinksOrderRecord
): Promise<{ ok: boolean; source: 'supabase' | 'local'; error?: string }> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .insert({
          order_number: order.order_number,
          customer_name: order.customer_name || 'Guest',
          phone: order.phone || '',
          note: order.note || '',
          order_mode: order.order_mode,
          preferences: order.preferences,
          total_price_inr: order.total_price_inr,
          status: order.status,
          items: order.items,
        })
        .select()
        .single();
      if (error) throw error;

      if (data?.id && order.items.length > 0) {
        await supabase.from('order_items').insert(
          order.items.map((it) => ({
            order_id: data.id,
            item_id: it.id,
            name: it.name,
            qty: it.qty,
            unit_price_inr: it.price,
          }))
        );
      }
      return { ok: true, source: 'supabase' };
    } catch (err) {
      return {
        ok: false,
        source: 'local',
        error: err instanceof Error ? err.message : 'Insert failed',
      };
    }
  }
  return { ok: true, source: 'local' };
}
