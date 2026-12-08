CREATE TABLE public.giveaway_settings (id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1), prize_book_id text NOT NULL DEFAULT '', closes_at timestamptz, rules text NOT NULL DEFAULT '', is_open boolean NOT NULL DEFAULT false);
GRANT SELECT, UPDATE ON public.giveaway_settings TO authenticated;
GRANT ALL ON public.giveaway_settings TO service_role;
ALTER TABLE public.giveaway_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage giveaway settings" ON public.giveaway_settings FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
INSERT INTO public.giveaway_settings (id) VALUES (1);
CREATE TABLE public.giveaway_entries (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), email text NOT NULL UNIQUE CHECK (length(email) <= 254), prize_book_id text NOT NULL, accepted_rules text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.giveaway_entries TO authenticated;
GRANT ALL ON public.giveaway_entries TO service_role;
ALTER TABLE public.giveaway_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins view giveaway entries" ON public.giveaway_entries FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE INDEX giveaway_entries_created_at_idx ON public.giveaway_entries (created_at DESC);
CREATE FUNCTION public.validate_giveaway_settings() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$ BEGIN
IF length(NEW.rules) > 5000 OR length(NEW.prize_book_id) > 100 THEN RAISE EXCEPTION 'Giveaway details are too long'; END IF;
IF NEW.is_open AND (length(trim(NEW.rules)) < 10 OR length(trim(NEW.prize_book_id)) = 0 OR NEW.closes_at IS NULL OR NEW.closes_at <= now()) THEN RAISE EXCEPTION 'Choose a prize, future closing date, and complete rules before opening entries'; END IF;
RETURN NEW; END; $$;
CREATE TRIGGER validate_giveaway_settings BEFORE UPDATE ON public.giveaway_settings FOR EACH ROW EXECUTE FUNCTION public.validate_giveaway_settings();
CREATE FUNCTION public.submit_giveaway_entry(_email text, _prize_book_id text, _rules text, _closes_at timestamptz) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ DECLARE settings public.giveaway_settings; BEGIN
SELECT * INTO settings FROM public.giveaway_settings WHERE id = 1 FOR SHARE;
IF NOT settings.is_open OR settings.closes_at IS NULL OR settings.closes_at <= now() THEN RAISE EXCEPTION 'Giveaway entries are closed'; END IF;
IF settings.prize_book_id <> _prize_book_id OR settings.rules <> _rules OR settings.closes_at <> _closes_at THEN RAISE EXCEPTION 'Giveaway details changed. Refresh and review the rules again'; END IF;
IF _email IS NULL OR length(_email) > 254 OR _email !~ '^[A-Za-z0-9.!#$%&''*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$' THEN RAISE EXCEPTION 'Enter a valid email address'; END IF;
INSERT INTO public.giveaway_entries(email, prize_book_id, accepted_rules) VALUES (lower(trim(_email)), settings.prize_book_id, settings.rules) ON CONFLICT (email) DO NOTHING;
END; $$;
REVOKE ALL ON FUNCTION public.submit_giveaway_entry(text,text,text,timestamptz) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_giveaway_entry(text,text,text,timestamptz) TO service_role;