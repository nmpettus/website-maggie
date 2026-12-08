import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';

const input = z.discriminatedUnion('action', [
  z.object({ action: z.literal('settings') }),
  z.object({ action: z.literal('enter'), email: z.string().trim().toLowerCase().max(254).email(), consent: z.literal(true), prize_book_id: z.string().min(1).max(100), rules: z.string().min(10).max(5000), round_number: z.number().int().positive(), website: z.string().max(0).optional() }),
]);

Deno.serve(async req => {
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Only POST is supported.' }, 405);
  try {
    const raw = await req.text();
    if (raw.length > 12000) return json({ error: 'Request is too large.' }, 400);
    let body;
    try { body = JSON.parse(raw); } catch { return json({ error: 'Invalid request.' }, 400); }
    const parsed = input.safeParse(body);
    if (!parsed.success) return json({ error: 'Check your email and confirm the giveaway rules.' }, 400);
    const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
    // Public entry is intentionally unsigned: no private rows are ever returned.
    if (parsed.data.action === 'settings') {
      const { data, error } = await client.from('giveaway_settings').select('prize_book_id,rules,is_open,round_number,entry_count').eq('id', 1).single();
      if (error) return json({ error: 'Giveaway details are unavailable. Please try again.' }, 503);
      return json({ settings: data });
    }
    const entry = parsed.data;
    const { error } = await client.rpc('enter_giveaway_round', { _email: entry.email, _prize_book_id: entry.prize_book_id, _rules: entry.rules, _round_number: entry.round_number });
    if (error) {
      if (error.message.includes('closed')) return json({ error: 'Giveaway entries are closed.' }, 409);
      if (error.message.includes('changed')) return json({ error: 'Giveaway details changed. Refresh and review the rules again.' }, 409);
      return json({ error: 'Your entry could not be saved. Please try again.' }, 503);
    }
    // Identical response for duplicate emails prevents exposing existing entries.
    return json({ success: true });
  } catch {
    return json({ error: 'Your entry could not be saved. Please try again.' }, 503);
  }
});