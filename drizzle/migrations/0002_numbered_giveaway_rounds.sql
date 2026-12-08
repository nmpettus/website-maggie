ALTER TABLE public.giveaway_settings ADD COLUMN round_number integer NOT NULL DEFAULT 1 CHECK (round_number > 0), ADD COLUMN entry_count integer NOT NULL DEFAULT 0 CHECK (entry_count BETWEEN 0 AND 20);
COMMENT ON COLUMN public.giveaway_settings.closes_at IS 'DEPRECATED: giveaways close after twenty signups, not a date';
CREATE TABLE public.giveaway_round_entries (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), round_number integer NOT NULL CHECK (round_number > 0), entry_number integer NOT NULL CHECK (entry_number BETWEEN 1 AND 20), email text NOT NULL CHECK (length(email) <= 254), prize_book_id text NOT NULL, accepted_rules text NOT NULL, is_winner boolean GENERATED ALWAYS AS (entry_number IN (1,10,20)) STORED, created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(round_number, email), UNIQUE(round_number, entry_number));
GRANT SELECT ON public.giveaway_round_entries TO authenticated;
GRANT ALL ON public.giveaway_round_entries TO service_role;
ALTER TABLE public.giveaway_round_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins view giveaway round entries" ON public.giveaway_round_entries FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE INDEX giveaway_round_entries_created_idx ON public.giveaway_round_entries (created_at DESC);
COMMENT ON TABLE public.giveaway_entries IS 'DEPRECATED: replaced by giveaway_round_entries; retained without deleting prior submissions';
CREATE OR REPLACE FUNCTION public.validate_giveaway_settings() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$ BEGIN
IF length(NEW.rules) > 5000 OR length(NEW.prize_book_id) > 100 THEN RAISE EXCEPTION 'Giveaway details are too long'; END IF;
IF NEW.is_open AND (length(trim(NEW.rules)) < 10 OR length(trim(NEW.prize_book_id)) = 0 OR NEW.entry_count >= 20) THEN RAISE EXCEPTION 'Choose a prize and complete rules before opening a round with fewer than twenty entries'; END IF;
IF NEW.round_number = OLD.round_number AND OLD.entry_count > 0 AND (NEW.prize_book_id <> OLD.prize_book_id OR NEW.rules <> OLD.rules) THEN RAISE EXCEPTION 'Keep this round prize and rules unchanged once entries have started'; END IF;
RETURN NEW; END; $$;
REVOKE EXECUTE ON FUNCTION public.submit_giveaway_entry(text,text,text,timestamptz) FROM service_role;
COMMENT ON FUNCTION public.submit_giveaway_entry(text,text,text,timestamptz) IS 'DEPRECATED: replaced by enter_giveaway_round';
CREATE FUNCTION public.enter_giveaway_round(_email text, _prize_book_id text, _rules text, _round_number integer) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ DECLARE settings public.giveaway_settings; next_number integer; BEGIN
SELECT * INTO settings FROM public.giveaway_settings WHERE id = 1 FOR UPDATE;
IF _round_number IS NULL OR _prize_book_id IS NULL OR _rules IS NULL OR settings.round_number <> _round_number OR settings.prize_book_id <> _prize_book_id OR settings.rules <> _rules THEN RAISE EXCEPTION 'Giveaway details changed. Refresh and review the rules again'; END IF;
IF _email IS NULL OR length(_email) > 254 OR _email !~ '^[A-Za-z0-9.!#$%&''*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$' THEN RAISE EXCEPTION 'Enter a valid email address'; END IF;
IF NOT settings.is_open OR settings.entry_count >= 20 THEN RAISE EXCEPTION 'Giveaway entries are closed'; END IF;
IF EXISTS (SELECT 1 FROM public.giveaway_round_entries WHERE round_number = settings.round_number AND email = lower(trim(_email))) THEN RETURN; END IF;
next_number := settings.entry_count + 1;
INSERT INTO public.giveaway_round_entries(round_number,entry_number,email,prize_book_id,accepted_rules) VALUES(settings.round_number,next_number,lower(trim(_email)),settings.prize_book_id,settings.rules);
UPDATE public.giveaway_settings SET entry_count = next_number, is_open = (next_number < 20) WHERE id = 1;
END; $$;
REVOKE ALL ON FUNCTION public.enter_giveaway_round(text,text,text,integer) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.enter_giveaway_round(text,text,text,integer) TO service_role;
CREATE FUNCTION public.start_next_giveaway_round(_prize_book_id text, _rules text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ DECLARE settings public.giveaway_settings; BEGIN
IF NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Only admins can start a new round'; END IF;
SELECT * INTO settings FROM public.giveaway_settings WHERE id = 1 FOR UPDATE;
IF settings.entry_count <> 20 THEN RAISE EXCEPTION 'Finish twenty signups before starting a new round'; END IF;
IF _prize_book_id IS NULL OR length(trim(_prize_book_id)) = 0 OR length(_prize_book_id) > 100 OR _prize_book_id = settings.prize_book_id THEN RAISE EXCEPTION 'Choose a different prize book'; END IF;
IF _rules IS NULL OR length(trim(_rules)) < 10 OR length(_rules) > 5000 THEN RAISE EXCEPTION 'Provide complete rules'; END IF;
UPDATE public.giveaway_settings SET round_number = round_number + 1, entry_count = 0, prize_book_id = _prize_book_id, rules = _rules, is_open = true WHERE id = 1;
END; $$;
REVOKE ALL ON FUNCTION public.start_next_giveaway_round(text,text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.start_next_giveaway_round(text,text) TO authenticated;