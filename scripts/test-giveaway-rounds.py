"""Regression checks against an isolated local PostgreSQL, never the app database."""
import concurrent.futures
import os
from pathlib import Path
import pwd
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parent.parent
BASE = Path(tempfile.mkdtemp(prefix="maggie-giveaway-test-", dir="/tmp"))
BASE.chmod(0o755)
OWNER = "nobody" if os.geteuid() == 0 else pwd.getpwuid(os.getuid()).pw_name
if os.geteuid() == 0:
    account = pwd.getpwnam(OWNER)
    os.chown(BASE, account.pw_uid, account.pw_gid)
PREFIX = ["runuser", "-u", OWNER, "--"] if os.geteuid() == 0 else []
INITDB = str(Path(shutil.which('initdb')).resolve())
PG_CTL = str(Path(shutil.which('pg_ctl')).resolve())
ENV = {**os.environ, "PGHOST": str(BASE), "PGPORT": "55439", "PGUSER": OWNER, "PGDATABASE": "postgres"}


def command(args, **kwargs):
    result = subprocess.run(args, capture_output=True, text=True, env=ENV, **kwargs)
    if result.returncode:
        print(result.stdout, result.stderr)
        result.check_returncode()
    return result


def sql(query):
    return command(["psql", "-X", "-v", "ON_ERROR_STOP=1", "-c", query])


started = False
try:
    command(PREFIX + [INITDB, "-D", str(BASE / "data"), "-A", "trust", "--no-locale"])
    command(PREFIX + [PG_CTL, "-D", str(BASE / "data"), "-l", str(BASE / "server.log"), "-o", f"-k {BASE} -p 55439 -h ''", "start"])
    started = True
    sql("""
      CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role;
      CREATE SCHEMA auth; CREATE TYPE public.app_role AS ENUM ('admin','user');
      CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$ SELECT NULL::uuid $$;
      CREATE FUNCTION public.has_role(uuid,public.app_role) RETURNS boolean LANGUAGE sql AS $$
        SELECT COALESCE(current_setting('request.jwt.claim.role',true) = 'admin',false)
      $$;
      GRANT USAGE ON SCHEMA auth TO authenticated;
    """)
    for name in ("0001_create_book_giveaway.sql", "0002_numbered_giveaway_rounds.sql", "0003_protect_giveaway_round_counters.sql"):
        sql((ROOT / "drizzle/migrations" / name).read_text())
    sql("""
      UPDATE public.giveaway_settings SET prize_book_id='gods-love', rules='First, tenth, twentieth win; closes at twenty.', is_open=true;
      DO $$ BEGIN
        BEGIN PERFORM public.start_next_giveaway_round('creation','Next giveaway rules.');
          RAISE EXCEPTION 'Expected admin access rejection';
        EXCEPTION WHEN OTHERS THEN IF SQLERRM <> 'Only admins can start a new round' THEN RAISE; END IF; END;
        PERFORM set_config('request.jwt.claim.role','admin',true);
        BEGIN PERFORM public.start_next_giveaway_round('creation','Next giveaway rules.');
          RAISE EXCEPTION 'Expected incomplete round rejection';
        EXCEPTION WHEN OTHERS THEN IF SQLERRM <> 'Finish twenty signups before starting a new round' THEN RAISE; END IF; END;
        PERFORM public.enter_giveaway_round('reader1@example.com','gods-love','First, tenth, twentieth win; closes at twenty.',1);
        PERFORM public.enter_giveaway_round('READER1@example.com','gods-love','First, tenth, twentieth win; closes at twenty.',1);
        IF (SELECT entry_count FROM public.giveaway_settings) <> 1 THEN RAISE EXCEPTION 'Duplicate email consumed a position'; END IF;
      END $$;
    """)
    print("check 1 ok: duplicates consume one position; only admins can restart completed rounds")
    for position in range(2, 20):
        sql(f"SELECT public.enter_giveaway_round('reader{position}@example.com','gods-love','First, tenth, twentieth win; closes at twenty.',1)")

    def contender(index):
        result = subprocess.run(["psql", "-X", "-v", "ON_ERROR_STOP=1", "-c",
          f"SELECT public.enter_giveaway_round('contender{index}@example.com','gods-love','First, tenth, twentieth win; closes at twenty.',1)"],
          capture_output=True, text=True, env=ENV)
        if result.returncode != 0:
            assert "Giveaway entries are closed" in result.stderr, result.stderr
        return result.returncode == 0

    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        assert sum(pool.map(contender, range(10))) == 1, "Only one slot remained"
    sql("""
      DO $$ BEGIN
        IF (SELECT entry_count FROM public.giveaway_settings) <> 20 OR (SELECT is_open FROM public.giveaway_settings) THEN RAISE EXCEPTION 'Round did not close at twenty'; END IF;
        IF (SELECT array_agg(entry_number ORDER BY entry_number) FROM public.giveaway_round_entries WHERE is_winner) <> ARRAY[1,10,20] THEN RAISE EXCEPTION 'Wrong winner positions'; END IF;
        IF (SELECT count(*) FROM public.giveaway_round_entries) <> 20 THEN RAISE EXCEPTION 'Extra concurrent entry'; END IF;
        PERFORM set_config('request.jwt.claim.role','admin',true);
        BEGIN PERFORM public.start_next_giveaway_round('gods-love','Next giveaway rules.');
          RAISE EXCEPTION 'Expected same-prize rejection';
        EXCEPTION WHEN OTHERS THEN IF SQLERRM <> 'Choose a different prize book' THEN RAISE; END IF; END;
        PERFORM public.start_next_giveaway_round('creation','Next giveaway rules.');
        IF (SELECT round_number FROM public.giveaway_settings) <> 2 OR (SELECT entry_count FROM public.giveaway_settings) <> 0 THEN RAISE EXCEPTION 'Round did not reset'; END IF;
        BEGIN PERFORM public.enter_giveaway_round('stale@example.com','gods-love','First, tenth, twentieth win; closes at twenty.',1);
          RAISE EXCEPTION 'Expected stale round rejection';
        EXCEPTION WHEN OTHERS THEN IF SQLERRM NOT LIKE 'Giveaway details changed%' THEN RAISE; END IF; END;
        PERFORM public.enter_giveaway_round('reader1@example.com','creation','Next giveaway rules.',2);
        IF (SELECT count(*) FROM public.giveaway_round_entries WHERE round_number=1) <> 20 THEN RAISE EXCEPTION 'History lost'; END IF;
        IF NOT EXISTS (SELECT 1 FROM public.giveaway_round_entries WHERE round_number=2 AND entry_number=1 AND is_winner) THEN RAISE EXCEPTION 'New round did not restart winners'; END IF;
      END $$;
    """)
    print("check 2 ok: concurrent entries stop at twenty; exactly positions 1, 10, and 20 win")
    print("check 3 ok: new prize resets numbering, retains history, accepts prior emails, and rejects stale requests")
    sql("""
      SET ROLE authenticated;
      DO $$ BEGIN
        IF (SELECT count(*) FROM public.giveaway_round_entries) <> 0 THEN RAISE EXCEPTION 'Private entries leaked'; END IF;
        BEGIN UPDATE public.giveaway_settings SET entry_count=0;
          RAISE EXCEPTION 'Expected counter permission rejection';
        EXCEPTION WHEN insufficient_privilege THEN NULL; END;
      END $$;
    """)
    print("check 4 ok: non-admins cannot read entries or edit round counters")
finally:
    if started:
        command(PREFIX + [PG_CTL, "-D", str(BASE / "data"), "stop", "-m", "immediate"])
    shutil.rmtree(BASE)