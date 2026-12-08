REVOKE UPDATE ON public.giveaway_settings FROM authenticated;
GRANT UPDATE(prize_book_id, rules, is_open) ON public.giveaway_settings TO authenticated;